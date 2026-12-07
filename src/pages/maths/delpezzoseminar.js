import * as React from 'react'
import Layout from "../../components/layout"
import Seo from "../../components/seo"
import DelPezzoContent from "../../components/delpezzocontent"

const DelPezzoPage = ({location}) => {
    return (
        <Layout location={location} pageTitle="Del Pezzo Moduli Seminar" container="clebsch">
            <DelPezzoContent />
        </Layout>
    )
}

export const Head = () => <><Seo title="Del Pezzo Moduli Seminar" /></>

export default DelPezzoPage
