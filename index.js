//if we want to create like this
//<div id="parent">
  //<div id="child">
//<h1>hello nested</h1>
  //</div> </div> how to create that type of stuff
    const heading=React.createElement("h1",{id:"heading"},"hello from React")   //{} it is for give attribute to tag       
    const root =ReactDOM.createRoot(document.getElementById("root"))
    //root.render(heading)
    console.log(heading)
const parent=React.createElement("div",{id:"parent"},
    React.createElement("div",{id:"child"},
        [React.createElement("h1",{},"hello nested"),React.createElement("h2",{},"hellofromsibling")] ))

        root.render([parent,heading]);  //let render multiple element




        //in child if we want to more then we use array you see
        // for one element if we render second time is rewrite first render