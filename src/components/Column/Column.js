import { useState } from "react";
import { Droppable } from "react-beautiful-dnd";

import Item from "../Item/Item";
import NewItem from "../NewItem/NewItem";
import Title from "../Title/Title";
import TitleForm from "../TitleForm/TitleForm";
import styles from "./Column.module.scss";

const Column = (props) => {
  const [columnTitle, setColumnTitle] = useState(props.column.title);
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className={styles.column}>
      {!isEditing && (
        <Title setIsEditing={setIsEditing} columnTitle={columnTitle} />
      )}
      {isEditing && (
        <TitleForm
          columnTitle={columnTitle}
          setColumnTitle={setColumnTitle}
          columnId={props.column.id}
          isEditing={isEditing}
          setIsEditing={setIsEditing}
        />
      )}
      <Droppable droppableId={props.column.id}>
        {(provided, snapshot) => (
          <div ref={provided.innerRef} {...provided.droppableProps}>
            {props.items.map((item, index) => (
              <Item
                key={item.id}
                item={item}
                index={index}
                columnId={props.column.id}
              />
            ))}
            {provided.placeholder}
            <NewItem columnId={props.column.id} />
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default Column;
