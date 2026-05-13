// import React,{useEffect,useState} from 'react'
// import { ToastContainer,toadt, toast } from 'react-toastify'
// import {Link} from 'react-router-dom'
// import{FiEdit} from 'react-icons/fi';
// const Testing = () => {

//     const [ProductItems,setProductsItems]=useState([]);

//     useEffect (()=>{
//         fetch(`http://localhost:7002/getin`)
//         .then((res)=>res.json())
//         .then((data)=>
//         setProductsItems(data))

//     },[])

//     const DeleteItems =(id)=>{
//         fetch(`http://localhost:7002/getin/${id}`,{
//             method:"DELETE",
//         })
//         .then(()=>{
//             toast.success('delete successfully');
//         setProductsItems((ProductItems.filter((Items)=>Items._id!==id)))    
//         })
//     }

//   return (
//     <div>
//         <ToastContainer/>
//         <div >
//             <div>
//                 <table >
//                     <div>
//                         <tr>
//                             <th>NAME</th>
//                             <th>DESCRIPTION</th>
//                             <th>IMAGE</th>
//                             <th>PRICE</th>
//                             <th>QUANTITY</th>
//                             <th>ACTION</th>
//                         </tr>

//                         {ProductItems?.map((Items)=>(
//                             <tr key={Items._id}>
//                                 <td>{Items.name}</td>
//                                 <td>{Items.des}</td>
//                                 <td><img src={Items.img} alt=''/></td>
//                                 <td>{Items.price}</td>
//                                 <td>{Items.quantity}</td>
//                                 <td>
//                                     <button className='table3' placeholder='delete' onClick={()=>DeleteItems(Items._id)}>Delete</button>
//                                     <Link to={`/edit/${Items._id}`}><button><FiEdit/></button></Link>
//                                 </td>
//                             </tr>
//                         ))}
//                     </div>
//                 </table>
//             </div>
//         </div>
//     </div>
//   )
// }

// export default Testing

