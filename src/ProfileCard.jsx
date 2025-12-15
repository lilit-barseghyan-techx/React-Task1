import "./ProfileCard.css";

function ProfileCard({ name, title, imageUrl }) {
  return (
    <div className="profile-card">
      <img className="profile-image" src={imageUrl} alt={name} />
      <h2 className="profile-name">{name}</h2>
      <p className="profile-title">{title}</p>
    </div>
  );
}

export default ProfileCard;
