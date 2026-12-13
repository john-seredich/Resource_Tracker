import { useEffect, useState } from "react";
import { Draggable } from "react-beautiful-dnd";
import { useDispatch } from "react-redux";

import { uiActions } from "../../store/ui-slice";
import styles from "./Item.module.scss";

const Item = (props) => {
  const [alert, setAlert] = useState(false);
  const dispatch = useDispatch();

  const copyToClipboardHandler = () => {
    navigator.clipboard.writeText(props.item.content);
    setAlert(true);
  };

  const deleteHandler = (event) => {
    event.stopPropagation(); // prevents the copy-to-clipboard onClick
    dispatch(
      uiActions.deleteItem({
        columnId: props.columnId,
        itemId: props.item.id,
      }),
    );
  };

  useEffect(() => {
    if (alert === true) {
      const timer = setTimeout(() => {
        setAlert(false);
      }, 2000);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [alert]);

  return (
    <Draggable draggableId={props.item.id} index={props.index}>
      {(provided) => (
        <div
          onClick={copyToClipboardHandler}
          ref={provided.innerRef}
          {...provided.dragHandleProps}
          {...provided.draggableProps}
          className={styles.item}
        >
          <button className={styles.delete} onClick={deleteHandler}>
            ✕
          </button>
          {props.item.content}
          {alert && <p className={styles.footer__alert}>Copied Link!</p>}
        </div>
      )}
    </Draggable>
  );
};

export default Item;
