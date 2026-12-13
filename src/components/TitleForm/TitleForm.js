import { useDispatch } from "react-redux";
import { uiActions } from "../../store/ui-slice";
import styles from "./TitleForm.module.scss";

const Titleform = (props) => {
  const dispatch = useDispatch();

  const onChange = (e) => {
    props.setColumnTitle(e.target.value);
  };

  const handleFocus = (e) => {
    e.target.select();
  };

  const handleBlur = () => {
    props.setIsEditing(false);
  };

  const submitHandler = (e) => {
    e.preventDefault();
    // Add Validation Logic in the future.
    if (props.columnTitle.length < 1) return;

    dispatch(
      uiActions.renameList({ title: props.columnTitle, id: props.columnId })
    );
    props.setIsEditing(false);
  };

  return (
    <form className={styles.form} onSubmit={submitHandler}>
      <input
        type="text"
        autoFocus
        value={props.columnTitle}
        onChange={onChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
    </form>
  );
};

export default Titleform;
