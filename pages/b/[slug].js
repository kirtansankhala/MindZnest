import React from 'react'
import { useEffect , useState} from 'react';
import { useRouter } from 'next/router';
 
const Slug=() => {
  const [data,setData] = useState()
 const host = "http://localhost:5000";
 const [loading, setLoading] = useState(true)

const router = useRouter()
      useEffect(() => {
if(!router.isReady) return;
let {slug} = router.query

console.log(slug)
                const getBlog = async ()=>{
          const response = await fetch(`${host}/api/${slug}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                "id": `${slug}`
            }
        });
        const blog= await response.json();
       setData(blog.blog) 
        setLoading(false)
        }
      getBlog()
      .catch()
      }, [router.isReady, router.query])

  return (
    <>
    {!loading?
                <div className="w-100 FJC-AC-FDR">
                  <div key={data._id} className='blog w-50 FJSB-AS-FDC'>

                    <h1 className="title">{data.title}</h1>
                  <img height={400} width={600} src={`data:image/jpeg;base64,${data.photo}`} alt="" />
                    
                    <div >{data.content}</div>

              </div>
                </div> : <div>hii</div>    
}
              
    </>
  )
}
export default Slug