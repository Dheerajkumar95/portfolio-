// The app's icon, or the first letter of its name when there is no icon file.
const AppIcon = ({ app, className = "" }) =>
  app.icon ? (
    <img src={app.icon} alt="" className={`rounded-[22%] object-cover ${className}`} />
  ) : (
    <span
      aria-hidden="true"
      className={`flex items-center justify-center rounded-[22%] bg-white font-display text-2xl font-bold text-ink ${className}`}
    >
      {app.name[0]}
    </span>
  );

export default AppIcon;
