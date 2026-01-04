import React from 'react'

export default function Button({classname , type , name , clickEvent}) {
  return (
    <button onClick={clickEvent} type={`${type || "button"}`} className={`${classname} md:border-2 box-border md:w-20 md:rounded-md rounded-sm border w-12 md:text-[17px] text-[10px] `}>{`${name || "button"}`}</button>
  )
}
