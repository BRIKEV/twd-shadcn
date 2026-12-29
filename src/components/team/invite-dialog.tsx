import { useState, type FormEvent, type ReactNode } from "react";
import { UserPlus } from "lucide-react";

import { inviteMember, ROLES, roleLabel, type AssignableRole, type Member } from "@/api/members";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Values {
  name: string;
  email: string;
  role: AssignableRole | "";
}
type Errors = Partial<Record<keyof Values, string>>;

const validate = ({ name, email, role }: Values): Errors => {
  const errors: Errors = {};
  if (!name.trim()) errors.name = "Enter a name.";
  if (!email.trim()) errors.email = "Enter an email.";
  else if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = "Enter a valid email.";
  if (!role) errors.role = "Choose a role.";
  return errors;
};

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function InviteForm({ onInvited }: { onInvited: (member: Member) => void }) {
  const [values, setValues] = useState<Values>({ name: "", email: "", role: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState("");

  // Errors appear on the first submit, then update as the fields change
  const errors = submitted ? validate(values) : {};
  const change = (changes: Partial<Values>) => {
    setValues((current) => ({ ...current, ...changes }));
    setServerError("");
  };
  const fieldProps = (field: keyof Values) => ({
    id: `invite-${field}`,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `invite-${field}-error` : undefined,
  });

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    const { name, email, role } = values;
    if (!role || Object.keys(validate(values)).length > 0) return;

    setSending(true);
    setServerError("");
    try {
      onInvited(await inviteMember({ name: name.trim(), email: email.trim(), role }));
    } catch (error) {
      setServerError((error as Error).message);
      setSending(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <Field id="invite-name" label="Name" error={errors.name}>
        <Input
          {...fieldProps("name")}
          value={values.name}
          onChange={(event) => change({ name: event.target.value })}
        />
      </Field>
      <Field id="invite-email" label="Email" error={errors.email}>
        <Input
          {...fieldProps("email")}
          type="email"
          placeholder="name@example.com"
          value={values.email}
          onChange={(event) => change({ email: event.target.value })}
        />
      </Field>
      <Field id="invite-role" label="Role" error={errors.role}>
        <Select
          value={values.role}
          onValueChange={(role) => change({ role: role as AssignableRole })}
        >
          <SelectTrigger {...fieldProps("role")} className="w-full">
            <SelectValue placeholder="Choose a role" />
          </SelectTrigger>
          <SelectContent position="popper">
            {ROLES.map((role) => (
              <SelectItem key={role} value={role}>
                {roleLabel(role)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      {serverError && (
        <p
          role="alert"
          className="rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive"
        >
          {serverError}
        </p>
      )}
      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline">
            Cancel
          </Button>
        </DialogClose>
        <Button type="submit" disabled={sending}>
          {sending ? "Sending..." : "Send invite"}
        </Button>
      </DialogFooter>
    </form>
  );
}

export function InviteDialog({ onInvited }: { onInvited: (member: Member) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <UserPlus />
          Invite member
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite a member</DialogTitle>
          <DialogDescription>They join the team when they accept the invite.</DialogDescription>
        </DialogHeader>
        {/* Unmounted when the dialog closes, so the form always starts empty */}
        <InviteForm
          onInvited={(member) => {
            setOpen(false);
            onInvited(member);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
