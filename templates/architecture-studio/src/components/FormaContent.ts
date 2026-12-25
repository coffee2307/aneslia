export const projects=[
 {name:"Courtyard Residence",category:"Private residence",image:4,detail:8,interior:1,caption:"A sheltered courtyard, framed by timber and glass.",idea:"The house is imagined around the relationship between a protected garden and daily life. Openings connect rooms to changing light while the darker exterior recedes into the landscape."},
 {name:"Still House",category:"Interior architecture",image:3,detail:5,interior:2,caption:"A restrained palette of stone, oak and natural light.",idea:"A calm sequence of spaces is created through tactile finishes and a precise rhythm of solid and open surfaces. Natural light provides the principal decorative element."},
 {name:"The Horizon Villa",category:"Private residence",image:9,detail:10,interior:6,caption:"Clear geometry and a continuous outdoor threshold.",idea:"The concept explores generous outdoor rooms, shaded transitions and a balance between privacy and openness. Each view is considered as part of the architectural composition."}
] as const;
export const imagePath=(base:string,i:number)=>base+"/atelier/study-"+String(i).padStart(2,"0")+".webp";
export const services=[
 {name:"Architecture",desc:"Private residences and distinctive buildings shaped around their site, climate and inhabitants.",image:10},
 {name:"Interior design",desc:"Spatial planning, bespoke details and considered finishes, from the first concept to the final atmosphere.",image:1},
 {name:"Material direction",desc:"A coherent palette of stone, timber, metal and light that carries the architectural intent into every room.",image:3}
] as const;
export const stages=[
 ["01","Discover","Understand the site, aspirations and everyday rituals."],
 ["02","Define","Develop spatial strategies, plans and a clear architectural language."],
 ["03","Refine","Resolve proportions, finishes and details through visual studies."],
 ["04","Deliver","Prepare the design direction for the next stage of development."]
] as const;
