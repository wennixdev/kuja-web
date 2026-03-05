
import {gallery} from "../data/gallery.js"

export default function Gallery(){

return(

<section id="gallery" className="py-24 bg-white">

<h2 className="text-4xl text-center font-bold mb-14">
Před / Po čištění
</h2>

<div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

{gallery.map((item,index)=>(

<div key={index} className="grid grid-cols-2 gap-4">

<div>
<p className="text-center font-semibold mb-2">Před</p>
<img src={item.before} className="rounded-xl"/>
</div>

<div>
<p className="text-center font-semibold mb-2">Po</p>
<img src={item.after} className="rounded-xl"/>
</div>

</div>

))}

</div>

</section>

)

}
