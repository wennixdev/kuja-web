
export default function Header(){

return(
<header className="fixed top-0 w-full bg-white shadow z-50">
<div className="max-w-6xl mx-auto flex justify-between items-center p-4">

<h1 className="font-bold text-xl text-blue-700">
Kuja Detailing
</h1>

<nav className="flex gap-6 font-medium">
<a href="#services">Služby</a>
<a href="#gallery">Galerie</a>
<a href="#contact">Kontakt</a>
</nav>

</div>
</header>
)

}
