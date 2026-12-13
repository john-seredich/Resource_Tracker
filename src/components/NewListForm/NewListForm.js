import styles from "./NewListForm.module.scss";
import { FaTimes } from "react-icons/fa";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { uiActions } from "../../store/ui-slice";

const NewListForm = (props) => {
  const [inputValue, setInputValue] = useState("");
  const dispatch = useDispatch();

  const onChange = (e) => {
    setInputValue(e.target.value);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    console.log(inputValue);

    // Add Validation Logic in the future.
    if (inputValue.length < 1) return;
    dispatch(uiActions.createList({ title: inputValue }));
    props.setIsAddingList(false);
  };

  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <input
        type="text"
        placeholder="Enter list title..."
        value={inputValue}
        onChange={onChange}
      />
      <div className={styles.form__buttons}>
        <button>Add Item</button>
        <button type="button" onClick={() => props.setIsAddingList(false)}>
          <FaTimes />
        </button>
      </div>
    </form>
  );
};

export default NewListForm;
