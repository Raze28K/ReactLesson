import styles from "./Profile.module.css";

function Profile({ fullname, username, avatar, description }) {
  return (
    <div className={styles.profile}>
      <h1 className={styles.fullname}>{fullname}</h1>
      <h3 className={styles.username}>{username}</h3>
      <img className={styles.avatar} src={avatar} alt="avatar" />
      <p className={styles.description}>{description}</p>
    </div>
  );
}

export default Profile;