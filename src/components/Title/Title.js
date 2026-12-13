import styles from "./Title.module.scss";

const Title = (props) => {
  return (
    <h2 className={styles.title} onClick={() => props.setIsEditing(true)}>
      {props.columnTitle}
    </h2>
  );
};

export default Title;
