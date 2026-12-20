import Explorer from "./explorer"
export const metadata={title:"Northeast India destinations & Darjeeling | Darjeeling Tours",description:"Find travel guides by state, interest and length of stay across Northeast India and the Darjeeling hills."}
export default function Directory(){
 return <main id="content" className="directory">
 <div className="label">Destination finder</div>
 <h1>Explore <em>Northeast India</em></h1>
 <p>Discover all eight states and nearby stops in the Darjeeling hills.</p>
 <Explorer/>
 </main>
}
