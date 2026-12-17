import type { User } from "@/payload-types";
import type { Access, FieldAccess } from "payload";

type StaffUser = User | null | undefined;

export const isAdminRole = (user: StaffUser): boolean => user?.role === "admin";

export const isEditorRole = (user: StaffUser): boolean =>
  user?.role === "editor";

export const isTeacherRole = (user: StaffUser): boolean =>
  user?.role === "teacher";

/** Admin or editor — full content collections. */
export const canManageContent = (user: StaffUser): boolean =>
  isAdminRole(user) || isEditorRole(user);

/** Admin, editor, or teacher — events and notices. */
export const canManageEventsNotices = (user: StaffUser): boolean =>
  canManageContent(user) || isTeacherRole(user);

export const authenticated: Access = ({ req: { user } }) => Boolean(user);

export const adminOnly: Access = ({ req: { user } }) => isAdminRole(user);

export const contentEditorAccess: Access = ({ req: { user } }) =>
  canManageContent(user);

export const eventsNoticesAccess: Access = ({ req: { user } }) =>
  canManageEventsNotices(user);

/** Public read for published/public site data. */
export const publicRead: Access = () => true;

export const adminFieldAccess: FieldAccess = ({ req: { user } }) =>
  isAdminRole(user);
