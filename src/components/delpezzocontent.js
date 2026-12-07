import * as React from "react"
import * as Styles from "./layout.module.css"

const DelPezzoContent = () => {
    return (
    <body className={`${Styles.container} ${Styles.clebsch}`} >
        <p>Welcome to the homepage for the moduli of del Pezzo surfaces seminar! I will try to keep this updated, but please also check the MS Digest for updates.</p>
        <p>
            Time: Wednesday 12pm-1pm. <br />
            Location: Greg Hjorth Seminar room, Peter Hall 107. <br />
            Exceptions: Moved to 12:30pm-1:30pm on <span style={{color:"var(--color-links-external-hover)"}}>17th September</span>. 
        </p>
        
        <p style={{textIndent: "3em hanging"}}>
            <span>Resources:</span>
            <br />
            Looijenga - <a href="https://webspace.science.uu.nl/~looij101/affartinml2a.pdf">Artin Groups and the Fundamental Groups of Some Moduli Spaces</a>
            <br />
            Beauville - <a href="https://doi.org/10.1017/CBO9780511623936">Complex Algebraic Surfaces</a> (Unimelb has institutional access)
        </p>

        <p>This is a reading seminar for the paper <i>Artin Groups and the Fundamental Groups of Some Moduli Spaces</i>, linked above. Among other things, the paper contains some techniques for calculating fundamental groups of moduli spaces, with groups related to Coxeter graphs appearing in the moduli of del Pezzo surfaces. After studying the groups, we will find toric spaces which have these groups as their fundamental groups. We will see that the toric spaces embed into the del Pezzo moduli, with the embedding giving an isomorphism of orbifold fundamental groups. </p>
        
        <p>The goal is to get experience with moduli spaces and the algebraic geometry of surfaces, so there will be room in the schedule to take a closer look at related topics of interest, for example the famous 27 lines on a cubic surface. Newcomers to algebraic geometry are welcome!</p>

        <h3>Schedule:</h3> 
        <h6>Introduction and Motivation</h6>
        <p style={{fontSize: "calc(var(--base-font-size)*0.9)", textIndent:"1em each-line"}}>
            Date: 6.08.25 <br /> 
            Speaker: Corey Lionis 
        </p>
        <p>I will give an overview of the goals of the paper and define the objects we will study: moduli spaces and their orbifold fundamental groups. We will talk about a particular class of examples that lead to the moduli of del Pezzo surfaces. I'll mention some of the ideas it would be helpful to expand on during the seminar, and if time permits I will run through the precise statements of the main results and the topological interpretation.</p>
        <h6>Hypersurface Moduli</h6>
        <p style={{fontSize: "calc(var(--base-font-size)*0.9)", textIndent:"1em each-line"}}>
            Date: 13.08.25 <br /> 
            Speaker: Corey Lionis 
        </p>
        <p>Since Alice is sick, I will review the hypersurface moduli space and explain some other results on fundamental groups of moduli spaces. I will also say something about how the fundamental group is known topologically.</p>
        <h6>Artin Groups and Orbit Space</h6>
        <p style={{fontSize: "calc(var(--base-font-size)*0.9)", textIndent:"1em each-line"}}>
            Date: 20.08.25 <br /> 
            Speaker: Alice Rossiter
        </p>
        <p>Alice will discuss the different groups we will need to know and their structure. She might talk a bit about Artin  braid groups to motivate the construction.</p>

        <h6>Toric Structure</h6>
        <p style={{fontSize: "calc(var(--base-font-size)*0.9)", textIndent:"1em each-line"}}>
            Date: 27.08.25 <br /> 
            Speaker: George Henderson-Walsh 
        </p>
        <p>George will explain how we see the groups as fundamental groups.</p>

        <h6>(Toric) blowups</h6>
        <p style={{fontSize: "calc(var(--base-font-size)*0.9)", textIndent:"1em each-line"}}>
            Date: 17.09.25 <br /> 
            Speaker: Phoenix Pham 
        </p>
        <p>Phoenix will go through some examples of blowups and then specialise to the toric blowup we need to understand.</p>

        <h6>Kodaira classifications and del Pezzo surfaces</h6>
        <p style={{fontSize: "calc(var(--base-font-size)*0.9)", textIndent:"1em each-line"}}>
            Date: 24.09.25 <br /> 
            Speaker: Dom Vlachos
        </p>
        <p>In this talk, Dom plans to discuss the definition of del Pezzo surface and explain which surfaces are del Pezzos of given degree. She will also discuss the Kodaira classification of surfaces and of singular fibres, explaining where del Pezzos fit in. </p>

        <h6>The moduli space of marked del Pezzo surfaces</h6>
        <p style={{fontSize: "calc(var(--base-font-size)*0.9)", textIndent:"1em each-line"}}>
            Date: 08.10.25 <br /> 
            Speaker: Adam Monteleone
        </p>
        <p>Adam will go over the definition and some of the properties of this moduli space. </p>

        <h6>The toric structure and toric extension</h6>
        <p style={{fontSize: "calc(var(--base-font-size)*0.9)", textIndent:"1em each-line"}}>
            Date: ??.??.25 <br /> 
            Speaker: ????
        </p>
        <p>We'll discuss a toric variety interpretation interpretation of the spaces George introduced us to, and then look at how the orbifold fundamental group behaves under extending from an open subscheme to a complementary Weil divisor. </p>
    </body>
    ) 
}

export default DelPezzoContent