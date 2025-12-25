import React, { useState, useRef } from 'react'
import './Container.css'
import Category from './Category'

const Container = () => {
  const categories = [
    {tag:'Health', color: '#F2F5FE'},
    {tag:'Work', color: '#EDFAF1'},
    {tag:'Mental Health', color: '#FAEEF8'},
    {tag:'Others', color: '#F3F3F3'}
  ]
  const [tasks, setTasks] = useState([])
  const titleRef = useRef()
  const categoryRef = useRef()
  const editRef = useRef(0)

  // const [tasks, setTasks] = useState([{
  //     id:1,
  //     title:"Gym",
  //     category:"Health",
  //     status: false,
  //   }])
    
    const changeStatus = (id)=>{
      const updated = tasks.map((task)=>task.id===id?{...task, status:!task.status}:task);
      setTasks(updated);
    }

    const onDelete = (id)=>{
      const updated = tasks.filter((task)=> task.id!==id)
      setTasks(updated)
    }

    const onAdd = (id)=>{
      if (editRef.current.value!=0){
          const title = titleRef.current.value
        const categorySelected = categoryRef.current.value
        if (title.trim()!==""){
          const newID = (tasks.length!==0)? tasks[tasks.length-1].id+1:1;
          const updated = [...tasks, {title:title, category:categories[categorySelected].tag, status:false, id:newID}]
          setTasks(updated)
        }
        titleRef.current.value = ""
        categoryRef.current.value = 0
      }
      else{
        
        const temp = tasks.filter((task)=> task.id===id )[0]
      titleRef.current.value = temp.title
      const categorySelected = categoryRef.current.value
        const updated = tasks.map((task)=> task.id===id? {...task, title:titleRef.current.value , category:categories[categorySelected].tag}:task)
        setTasks(updated)
      
      titleRef.current.value = ""
      categoryRef.current.value = 0
      }
    }

    const onEdit = (id)=>{
      editRef.current = editRef.current==0? 1: 0
      
    }

    const renderCategoryCards = () => {
      const categoryCount = {}
      tasks.forEach(task => {
        if (!(task.category in categoryCount)) {
          categoryCount[task.category] = 0
        }
        categoryCount[task.category]++
      })

      return categories.map(category => (
        <Category 
          key={category.tag.toLowerCase().split().join("-")} 
          tag={category.tag} 
          color={category.color} 
          count={categoryCount[category.tag] ?? 0} 
        />
      ))
    }

  return (
    <div className='container'>
      <div className='items'>
        {renderCategoryCards()}
        <br/>
      </div>
      <div className='list'>
        <input type="text" ref={titleRef} />
        <select ref={categoryRef}>
          <option value={0}>Health</option>
          <option value={1}>Work</option>
          <option value={2}>Mental Health</option>
          <option value={3}>Others</option>
        </select>
        <button onClick={onAdd}>{editRef.current.value!==0?'Add':'Edit'}</button>
      </div>
      <br/>
      <h2 className='heading'>TODO-LIST</h2><hr></hr>
      <div className='shell'>{
        tasks.map((task) => (
          <div key={tasks.id}>
            <div className='taskbox'>
              <input className='task-checkbox' type="checkbox" onChange={()=> changeStatus(task.id)} checked={task.status}/>
              <p style={{textDecoration:task.status?'line-through':'none'}} className='title'>{task.title}</p>{"  "} 
              <button className='editButton' onClick={()=>onEdit(task.id)}>Edit</button>
              <button type="text" className='deleteButton' onClick={()=>onDelete(task.id)}>Delete</button> <br/> 
            </div> 
            <p style={{textAlign:'left', marginLeft:'123px', color:'Grey'}} className='t_items'>{task.category}</p> <br/> <hr />
          </div> ))}
      </div>
    
    </div>
  )
}

export default Container
