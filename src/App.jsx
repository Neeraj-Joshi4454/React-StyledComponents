

import './AppNew.css';

import styles from './App.module.css';

import Home from './components/Home';

const App = () => {
  console.log("Styles", styles)
  return(
    <>
      {/* inline css */}
      {/* <h1 style={{color:"red", backgroundColor: "yellow"}}>Hello from react</h1> */}


      {/* external CSS */}

      {/* <h1 className="redHeading underlineText">Hello from react</h1> */}


      {/* modular CSS */}

      {/* <h1 className={styles.redHeading} >Hello from react</h1> */}

      <Home/>

    </>
  );
}


export default App;