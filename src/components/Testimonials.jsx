
export default function Testimonials(){

const testimonials=[
{name:"Martin",text:"Auto vypadá jako nové!"},
{name:"Petr",text:"Perfektní práce a rychlé domluvení."},
{name:"Lucie",text:"Doporučuji všem!"}
]

return(

<section className="py-24 bg-gray-100">

<h2 className="text-4xl font-bold text-center mb-12">
Recenze zákazníků
</h2>

<div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

{testimonials.map((t,i)=>(

<div key={i} className="bg-white p-6 rounded-xl shadow">

<p className="mb-4">{t.text}</p>
<p className="font-semibold">{t.name}</p>

</div>

))}

</div>

</section>

)

}
