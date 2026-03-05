
import {services} from "../data/services.js"

export default function Services(){

return(

<section id="services" className="py-24 bg-gray-100">

<h2 className="text-4xl font-bold text-center mb-14">
Naše služby
</h2>

<div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

{services.map((s,i)=>(

<div key={i} className="bg-white p-6 rounded-xl shadow">

<h3 className="text-xl font-semibold">
{s.title}
</h3>

<p className="text-blue-600 mt-4 font-bold">
{s.price}
</p>

</div>

))}

</div>

</section>

)

}
