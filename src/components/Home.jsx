
import styled from 'styled-components';

const H1 = styled.h1`
  color: lightblue;
  background-color: orange;
`

const PrimaryBtn = styled.button`
   padding: 10px 20px;
   font-size: 16px;
   background-color: blue;
   color:white;
   border:none;
   border-radius:5px;
   cursor:pointer;
`

const SecondaryButton = styled.button`
    padding: 8px 16px;
    font-size: 14px;
    background-color: gray;
    color:white;
    border:none;
    border-radius:4px;
    cursor:pointer;
`
const Card = styled.div`
    box-shadow: 0 4px 8px 0 rgba(0,0,0,0.2);
    transition: 0.3s;
    width: 40%;
    padding: 16px;
    border-radius: 5px;
`


const Home = () => {
    return(
        <>
            <H1>Hello this is heading created with styled component</H1>

            <h1>Hello this is normal heading</h1>

            <H1>Another use of styled components</H1>


            <button>Click me</button>
            <PrimaryBtn>Click me</PrimaryBtn>
            <SecondaryButton>Click me</SecondaryButton>

            <div style={{display: "flex", gap: "12px"}}>
                <Card>Card component1</Card>
                <Card>Card component2</Card>
                <Card>Card component3</Card>
            </div>
            
        </>
    );
}

export default Home;