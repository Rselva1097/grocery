import React from 'react';

const Items = ({items,removeItem,editItem}) => {

  return (
    <div className="items">
        {items.map((item)=>{
            return  <div key={item.id} className='single-item'>
      <input
        type='checkbox'
        checked={item.completed}
        onChange={() => editItem(item.id)}
      />
      <p
        style={{
          textTransform: 'capitalize',
          textDecoration: item.completed && 'line-through',
        }}
      >
        {item.name}
      </p>
      <button
        className='btn remove-btn'
        type='button'
        onClick={() => removeItem(item.id)}
      >
        delete
      </button>
    </div>
        })}
    </div>
  );
};

export default Items;