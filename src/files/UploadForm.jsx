
import { ToastContainer ,toast } from 'react-toastify';

const UploadForm = () => {

    
    const handleSubmit=(event)=>{

        event.preventDefault();
        
        const form=event.target;
        const name=form.name.value;
        const img=form.img.value;
        const des=form.des.value;
        const price=form.price.value;
        
 
        const quantity=1;

        if(name==="" || img==="" ||des==="" || price==="")
        {
            toast.error(' Fill all Fields to upload product');
        }else{

            const data={name,img,des,price,quantity};
            // console.log(foods,"foods in object ");
            
            fetch('http://localhost:7002/purches',{
                method:"POST",
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify(data),
            })
            // .then((res)=>res.json())
            .then((data)=>{
                toast.success('added successfully');
                form.reset();
                window.location.href="/test"
            }
            )

        }

        }

        return (
            <div>
                <ToastContainer/>
              <div class=" upload6">
   
        <form onSubmit={handleSubmit} >
            <h2> Product UPLOAD</h2>
            
                <label value="name"><b>Name </b></label>
                <input type="text" name="name" className='ms-3'/>
        <br></br>
                <br></br>

                <label value="img"><b>IMAGE</b></label>
                <input type='img' name="img" className='ms-3'/>

                   <br></br>
                <br></br>
              

                <label value="des"><b>DES</b></label>
                <input type='text' name='des' className='ms-3'/>

                   <br></br>
                <br></br>

                <label value="price"><b>PRICE</b></label>
                <input type='numbers' name='price' className='ms-3'/>

   <br></br>
                <br></br>

                <button type="submit" class="btn btn-primary"> Submit </button>
                
        </form>
        </div>
       
    </div>
    
       )

}


export default UploadForm