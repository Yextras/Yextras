// Shared, mutable session state.
export const state = {
  role: "guest",
  authMode: "signin",
  lastProfile: null,
  banDialogShownFor: null,
};

export const isStaff = () => state.role === "owner" || state.role === "moderator";
