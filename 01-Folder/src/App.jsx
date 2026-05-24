import React from 'react'

const App = () => {
  return (
    <>
    <div id='dad'>
      <h1 id='child1' >h1 ka hello</h1>
      <h2 id='child2'>h2 ka bhi</h2>
    </div>
    {/* <h3>h3 naa kar paayelaala</h3>  */}
     {/* if i want to return another div i have to use fragmentation i.e. to use empty tags <></>  */}
    <div id='chacha'> 
    
      <h1>ahaahhahahah</h1>
    </div>
    </>
    // now after fragmentation both the divs will get printed | before we can only return one thing i.e., 
    // if we want to return div dad or div chacha 
  )
}

export default App
