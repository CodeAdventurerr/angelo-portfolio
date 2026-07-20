import ProjectGrid from "./ProjectGrid";


export default function Projects(){

return(

<section
id="projects"
className="
scroll-mt-24
py-24
"
>


<div
className="
mx-auto
max-w-6xl
px-6
"
>


<div className="text-center mb-8">


<h2
className="
text-4xl
md:text-5xl
font-bold
text-black
dark:text-white
"
>
Projects
</h2>


<p
className="
mt-4
text-zinc-600
dark:text-zinc-400
"
>
Selected work across applied AI, full-stack development, and interactive systems.
</p>


</div>


<ProjectGrid />


</div>


</section>

)

}
