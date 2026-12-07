import * as React from "react"
import { Link } from 'gatsby'
import Layout from "../components/layout"
import Seo from "../components/seo"

const MathsIndex = ({location}) => {
    return (
        <Layout location={location} pageTitle="Maths">
            <nav>
                    <ul style={{listStyleType: "square"}}>
                      <li style={{fontSize: "1.3rem"}}><Link to="./blog" style={{textDecoration: "none", color:"var(--color-links-internal)"}}>Blog</Link></li>
                      <li style={{fontSize: "1.3rem"}}><Link to="./notes" style={{textDecoration: "none", color:"var(--color-links-internal)"}}>Notes</Link></li>
                      <li style={{fontSize: "1.3rem"}}><Link to="./delpezzoseminar" style={{textDecoration: "none", color:"var(--color-links-internal)"}}>Moduli of Del Pezzo Surfaces Seminar</Link></li>
                    </ul>
            </nav>
        </Layout>
    )
}

export const Head = () => <Seo title="Maths" />

export default MathsIndex