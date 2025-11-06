import React, { useEffect, useState } from 'react'
import OptionTable from '../components/OptionTable'
import OptionModal from '../components/OptionModal'
import {Breadcrumb, Row, Col, Button} from "react-bootstrap";
import axios from "axios"



const Option = () => {

   const [show, setShow] = useState(false);
    
     const[ Option, setlistofOption] = useState([])
    
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
  
    useEffect(()=>{
    axios.get("http://localhost:3005/api/Option").then((response)=>{
      console.log(response)
      setlistofOption(response.data)
    })
  }, [])
  return (
   <div className='mb-3 mx-3'>
       <Breadcrumb>
       {/* <Breadcrumb.Item href = "#">Home</Breadcrumb.Item> */}
        <Breadcrumb.Item Active>Option</Breadcrumb.Item>
       </Breadcrumb>
       <div className='mb-1'>
        <h1>list Of Option</h1>
       </div>
       <Row>
        <Col md={{span: 4, offset: 8}}>
        <div className="d-grind mb-1">
          <Button variant='success' onClick={() => handleShow()}>Add Option</Button>
        </div>    
        </Col>
       </Row>
       <OptionTable data={setlistofOption}/>
       <OptionModal show={show} handleClose={handleClose}/>
    </div>
  )
}

export default Option