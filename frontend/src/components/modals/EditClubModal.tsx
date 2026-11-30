import { useLayoutEffect, useRef, useState, type SyntheticEvent } from 'react';
import { Alert, Button, Form, Modal } from 'react-bootstrap';
import type { Club, ClubCategory } from '../../types/club';
import {useAuth} from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import {
  isUnauthorizedError,
  requestClub,
  updateClub,
  type UpdateClubPayload,
} from '../../api/clubApi';


interface EditClubModalProps {
  show: boolean;
  club: Club | null;
  onHide: () => void;
  onSuccess?: (updatedClub: Club) => void;
}

const CLUB_CATEGORY_OPTIONS: { value: ClubCategory; label: string }[] = [
  { value: 'ACADEMIC', label: 'Academic' },
  { value: 'CULTURAL', label: 'Cultural' },
  { value: 'SPORTS', label: 'Sports' },
  { value: 'OTHER', label: 'Other' },

];
const CLUB_NAME_PATTERN = /^[\p{L}\p{M}\p{N}\p{P} +]+$/u;
const NAME_MAX_LENGTH = 100;
const DESCRIPTION_MAX_LENGTH = 1000;
const LOCATION_MAX_LENGTH = 120;


const WEEKDAY_PATTERN = /^(monday|tuesday|wednesday|thursday|friday|saturday|sunday)$/i;
const TIME_PATTERN = /^(1[0-2]|0?[1-9]):[0-5][0-9]\s?(AM|PM)$/i;
const CLUB_FORM_ERROR_ID = 'club-form-error';

type ClubField = 'name' | 'description' | 'day' | 'time';

function isClubNameServerError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  const { status, code } = err as { status?: number; code?: string };
  if (code === 'ERR_CLUB_NAME_EXISTS') return true;
  const message = err.message.toLowerCase();
  if (status === 400) return message.includes('club name');
  if (status === 409) return message.includes('name');
  return false;
}

function formatMeetingDay(value: string): string {
  const trimmed = value.trim().toLowerCase();
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function formatMeetingTime(value: string): string {
  const match = value.trim().match(/^(1[0-2]|0?[1-9]):([0-5][0-9])\s?(AM|PM)$/i);
  if (!match) return value.trim();

  const hour = String(Number(match[1]));
  const minute = match[2];
  const period = match[3].toUpperCase();

  return `${hour}:${minute} ${period}`;
}

function clubHadMeeting(club: Club): boolean {
  return Boolean(
    club.meeting?.day?.trim() ||
      club.meeting?.time?.trim() ||
      club.meeting?.location?.trim(),
  );
}

export function EditClubModal({ show, club, onHide, onSuccess }: EditClubModalProps) {
  const [submitting, setSubmitting] = useState(false);

  if (!show || !club) {
    return null;
  }

  return (
      <EditClubForm  
      key={club._id} 
      club={club}  
      submitting={submitting}
       setSubmitting={setSubmitting} 
       onHide={onHide} 
       onSuccess={onSuccess} />
  );
}

export function CreateClubModal({
  show,
  onHide,
  onCreated,
}: {
  show: boolean;
  onHide: () => void;
  onCreated?: () => void;
}) {
  const [submitting, setSubmitting] = useState(false);

  if (!show) return null;

  return (
    <EditClubForm
      club={null}
      submitting={submitting}
      setSubmitting={setSubmitting}
      onHide={onHide}
      onCreated={onCreated}
    />
  );
}

type EditClubFormProps = {
  club: Club | null;
  submitting: boolean;
  setSubmitting: (submitting: boolean) => void;
  onHide: () => void;
  onSuccess?: (updatedClub: Club) => void;
  onCreated?: () => void;
};

function EditClubForm({ club, submitting, setSubmitting, onHide, onSuccess, onCreated }: EditClubFormProps) {

  const { setUser } = useAuth();
  const navigate = useNavigate();

  const creating = club === null;

  const [name, setName] = useState(club?.name ?? '');

  const [category, setCategory] = useState<ClubCategory>(club?.category ?? 'OTHER');
  const [description, setDescription] = useState(club?.description ?? '');
  const [meetingDay, setMeetingDay] = useState(club?.meeting?.day ?? '');
  const [meetingTime, setMeetingTime] = useState(club?.meeting?.time ?? '');
  const [meetingLocation, setMeetingLocation] = useState(club?.meeting?.location ?? '');
  const [error, setError] = useState<string | null>(null);

  const [nameInvalid, setNameInvalid] = useState(false);
  const [descriptionInvalid, setDescriptionInvalid] = useState(false);
  const [meetingDayInvalid, setMeetingDayInvalid] = useState(false);
  const [meetingTimeInvalid, setMeetingTimeInvalid] = useState(false);
  const submittingRef = useRef(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const meetingDayRef = useRef<HTMLInputElement>(null);
  const meetingTimeRef = useRef<HTMLInputElement>(null);
  const focusFieldRef = useRef<ClubField | null>(null);
  const [focusNonce, setFocusNonce] = useState(0);

  function focusField(field: ClubField) {
    focusFieldRef.current = field;
    setFocusNonce((nonce) => nonce + 1);
  }

  // Same error text does not announce again, so move focus even when the words did not change.
  useLayoutEffect(() => {
    const field = focusFieldRef.current;
    if (!field) return;
    focusFieldRef.current = null;
    const node =
      field === 'name' ? nameRef.current
      : field === 'description' ? descriptionRef.current
      : field === 'day' ? meetingDayRef.current
      : meetingTimeRef.current;
    node?.focus();
  }, [focusNonce]);

  const describedBy = (invalid: boolean) => (invalid && error ? CLUB_FORM_ERROR_ID : undefined);


  function handleFieldChange() {
    if (error) {
      setError(null);
    }
  }

  function handleNameChange(value: string) {
    setName(value);
    handleFieldChange();

    const trimmed = value.trim();
    if (!trimmed) {
      setNameInvalid(false);
      return;
    }

    if (!CLUB_NAME_PATTERN.test(trimmed)) {
      setNameInvalid(true);
      setError('Club name contains invalid characters.');
    } else {
      setNameInvalid(false);
    }
  }

  function handleDescriptionChange(value: string) {
    setDescription(value);
    setDescriptionInvalid(false);
    handleFieldChange();
  }


  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittingRef.current) return;

    const trimmedName = name.trim();
    const trimmedDescription = description.trim();
    const trimmedDay = meetingDay.trim();
    const trimmedTime = meetingTime.trim();
    const trimmedLocation = meetingLocation.trim();

    const isNameMissing = !trimmedName;
    const isNamePatternInvalid = Boolean(trimmedName) && !CLUB_NAME_PATTERN.test(trimmedName);
    const isDescriptionMissing = !trimmedDescription;
    const isDayInvalid = Boolean(trimmedDay) && !WEEKDAY_PATTERN.test(trimmedDay);
    const isTimeInvalid = Boolean(trimmedTime) && !TIME_PATTERN.test(trimmedTime);

    setNameInvalid(isNameMissing || isNamePatternInvalid);
    setDescriptionInvalid(isDescriptionMissing);
    setMeetingDayInvalid(isDayInvalid);
    setMeetingTimeInvalid(isTimeInvalid);

    const problems: { field: ClubField; message: string }[] = [];
    if (isNameMissing) problems.push({ field: 'name', message: 'Club name is required.' });
    else if (isNamePatternInvalid) problems.push({ field: 'name', message: 'Club name contains invalid characters.' });
    if (isDescriptionMissing) problems.push({ field: 'description', message: 'Club description is required.' });
    if (isDayInvalid) problems.push({ field: 'day', message: 'Meeting day must be a day of the week, like Monday.' });
    if (isTimeInvalid) problems.push({ field: 'time', message: 'Meeting time must look like 6:30 PM.' });

    if (problems.length > 0) {
      setError(problems.map((problem) => problem.message).join(' '));
      focusField(problems[0].field);
      return;
    }

    const hasMeetingInputs = Boolean(trimmedDay || trimmedTime || trimmedLocation);
    let meetingPayload: UpdateClubPayload['meeting'];
    let builtMeeting: NonNullable<Club['meeting']> | undefined;

    if (hasMeetingInputs) {
      builtMeeting = {};
      if (trimmedDay) builtMeeting.day = formatMeetingDay(trimmedDay);
      if (trimmedTime) builtMeeting.time = formatMeetingTime(trimmedTime);
      if (trimmedLocation) builtMeeting.location = trimmedLocation;
      meetingPayload = builtMeeting;
    } else if (club && clubHadMeeting(club)) {
      meetingPayload = {};
    }


    const payload: UpdateClubPayload = {
      name: trimmedName,
      description: trimmedDescription,
      category,
      ...(meetingPayload !== undefined ? { meeting: meetingPayload } : {})
    };

    submittingRef.current = true;
    setSubmitting(true);
    setError(null);

    try {
      if (!club) {
        await requestClub({
          name: trimmedName,
          description: trimmedDescription,
          category,
          ...(builtMeeting ? { meeting: builtMeeting } : {}),
        });
        onCreated?.();
        onHide();
        return;
      }

      const updatedClub = await updateClub(club._id, payload);
       onSuccess?.({
        ...club,
        ...updatedClub,
        status: club.status,
        role: club.role,
        meeting: updatedClub.meeting ?? meetingPayload ?? club.meeting,
      });     
       onHide();
    } catch (err) {

      if (isUnauthorizedError(err)) {
        setUser(null);
        navigate('/login');
        return;
      }

      const message = err instanceof Error ? err.message : creating ? 'Failed to request club.' : 'Failed to update club.';
      const nameError = isClubNameServerError(err);
      setNameInvalid(nameError);
      setError(message);
      if (nameError) focusField('name');
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  return (
    <Modal
      show
       onHide={() => !submitting && onHide()}
      backdrop="static"
      keyboard={!submitting}
      centered
      aria-labelledby={creating ? 'create-club-modal-title' : 'edit-club-modal-title'}
    >
      <Modal.Header closeButton={!submitting} closeLabel={creating ? 'Close create club modal' : 'Close edit club modal'}>
        <Modal.Title id={creating ? 'create-club-modal-title' : 'edit-club-modal-title'}>
          {creating ? 'Create Club' : 'Edit Club'}
        </Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit} aria-busy={submitting} noValidate>
        <Modal.Body>
          {error && (
            <Alert id={CLUB_FORM_ERROR_ID} variant="danger">
              {error}
            </Alert>
          )}

          <Form.Group className="mb-3" controlId="edit-Club-Name">
            <Form.Label>Club Name <span aria-hidden="true">*</span> </Form.Label>
            <Form.Control
              ref={nameRef}
              type="text"
              required
              aria-required="true"
              aria-invalid={nameInvalid}
              aria-describedby={describedBy(nameInvalid)}
              maxLength={NAME_MAX_LENGTH}
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              disabled={submitting}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="edit-Club-Category">
            <Form.Label>Category</Form.Label>
            <Form.Select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value as ClubCategory);
                handleFieldChange();
              }}              
              disabled={submitting}
            >
              {CLUB_CATEGORY_OPTIONS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3" controlId="edit-Club-Description">
            <Form.Label>Description <span aria-hidden="true">*</span></Form.Label>
            <Form.Control
              ref={descriptionRef}
              as="textarea"
              rows={3}
              required
              aria-required="true"
              aria-invalid={descriptionInvalid}
              aria-describedby={describedBy(descriptionInvalid)}
              maxLength={DESCRIPTION_MAX_LENGTH}
              value={description}
              onChange={(e) => handleDescriptionChange(e.target.value)}
              disabled={submitting}
            />
          </Form.Group>

          <fieldset className="border-0 p-0 m-0" disabled={submitting}>
            <legend className="visually-hidden">Meeting Schedule</legend>
            <div className="row g-3 mb-3">
              <div className="col-6">
                <Form.Group controlId="edit-Meeting-Day">
                  <Form.Label>Meeting Day</Form.Label>
                  <Form.Control
                    ref={meetingDayRef}
                    type="text"
                    placeholder="e.g. Monday"
                    aria-invalid={meetingDayInvalid}
                    aria-describedby={describedBy(meetingDayInvalid)}
                    value={meetingDay}
                    onChange={(e) => {
                      setMeetingDay(e.target.value);
                      setMeetingDayInvalid(false);
                      handleFieldChange();
                    }}
                  />
                </Form.Group>
              </div>
              <div className="col-6">
                <Form.Group controlId="edit-Meeting-Time">
                  <Form.Label>Meeting Time</Form.Label>
                  <Form.Control
                    ref={meetingTimeRef}
                    type="text"
                    placeholder="e.g. 6:30 PM"
                    aria-invalid={meetingTimeInvalid}
                    aria-describedby={describedBy(meetingTimeInvalid)}
                    value={meetingTime}
                    onChange={(e) => {
                      setMeetingTime(e.target.value);
                      setMeetingTimeInvalid(false);
                      handleFieldChange();
                    }}
                  />
                </Form.Group>
              </div>
            </div>

            <Form.Group className="mb-2" controlId="edit-Meeting-Location">
              <Form.Label>Meeting Location</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. Reitz Union 2320"
                maxLength={LOCATION_MAX_LENGTH}
                value={meetingLocation}
                onChange={(e) => {
                  setMeetingLocation(e.target.value);
                  handleFieldChange();
                }}
              />
            </Form.Group>
          </fieldset>
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="outline-secondary"
            className="rounded-2 px-4 fw-semibold"
            disabled={submitting}
            onClick={ onHide}
            aria-label="Cancel and close modal"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="rounded-2 px-4 fw-semibold text-white"
            style={{ backgroundColor: '#3046C3', borderColor: '#3046C3' }}
            disabled={submitting}
          >
            {submitting ? (creating ? 'Creating...' : 'Saving...') : creating ? 'Create' : 'Save'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}