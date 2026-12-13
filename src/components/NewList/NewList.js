import styles from "./NewList.module.scss";
import { FaPlus } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { uiActions } from "../../store/ui-slice";
import { useState } from "react";
import NewListForm from "../NewListForm/NewListForm";

const NewList = () => {
  const [isAddingList, setIsAddingList] = useState(false);

  return (
    <div className={styles.newList}>
      {!isAddingList && (
        <button className={styles.newList__button}>
          <FaPlus />
          <span onClick={() => setIsAddingList(true)}>Add another list</span>
        </button>
      )}
      {isAddingList && <NewListForm setIsAddingList={setIsAddingList} />}
    </div>
  );
};

export default NewList;
