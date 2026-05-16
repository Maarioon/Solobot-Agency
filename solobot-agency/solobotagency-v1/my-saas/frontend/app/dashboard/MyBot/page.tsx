import React from 'react'

export default function MyBotPage() {
  return (
    /* BEGIN: Main Page Content */
    <main className="page-container" data-purpose="dashboard-main">

      {/* BEGIN: Top Section */}
      {/* This block contains the Logo, Sidebar Navigation Top, Title, Create Button and the first row of bots */}
      <section className="image-block" data-purpose="header-and-top-bots">
        <img
          alt="Solobot Agency Dashboard Top Section"
          src="https://lh3.googleusercontent.com/aida/ADBb0uiwjEhJFYvpJpfBCDoBloqB-iPpao96eI1uXEm3RgjpTEXiPXwIB7YdJW1-rR7L8B4rVtM_AxW--oL-WoUypByKXPY5zteawyBUje5288ny3K1-pOUM7LRc6TQzaWw7WpGcsvvpbZ4zvzo82uIRqYwGegebvZh_Qdp2ktHERO7ud8ub-B-NvFy8ZAqfuJD8_Q3kzu1Jg9-PAnHC016dDjvVLpP9yoyhmMJ-odAG_WCyt3CPmVJUoSehCisM0Pm7CspHJGMFxAPA0S0"
        />
      </section>
      {/* END: Top Section */}

      {/* BEGIN: Middle Section */}
      {/* This block contains the middle section of the sidebar and the second row of bots */}
      <section className="image-block" data-purpose="middle-bots-and-sidebar">
        <img
          alt="Solobot Agency Dashboard Middle Section"
          src="https://lh3.googleusercontent.com/aida/ADBb0ujTTo6LqEnqhVcVgobLCJOwkFRwOpx-dUNsekQGWGB2MF_nA542FIvjgJk2bT39TAFBj3LYFCdrxkJrvj2BKDP42ToEp68Jze3OHDtYR742eWAcUmtAq0hj7UuQJ1I9kMJofQXPVNKYw7ixYw0ZaPFAbNdpC0GM_ZZotkJ3H1Nfda-L1uhcf-Zp4Fjx2zsftT32o-pYh5YwLUNGI1Bi48cfIc7su7T7hivsdV1RePneGwxcODwpSCAPSEE6mYdg85JVhLAyV0jH1ts"
        />
      </section>
      {/* END: Middle Section */}

      {/* BEGIN: Bottom Section */}
      {/* This block contains the final row of bots and the Sign Out section in the sidebar */}
      <section className="image-block" data-purpose="footer-bots-and-signout">
        <img
          alt="Solobot Agency Dashboard Bottom Section"
          src="https://lh3.googleusercontent.com/aida/ADBb0ugfzMGDj3yWijVs_VMF36IXu_z8FjnVoYGEKtRC-zfM3ZQ81lqiHooUpg7iKEuEawXqf3_NxBTcL2jOtZg5zTAac4gGofWoz8CvMtM0TE4hK7Nu05GlgCnihyoFt7A61H2ernnTW7apnunHGmtYeEs4IkzM3YiqHapjQAhSTsuhIujxGM2blSnh9rsuI9udKcaZNH2GxB_MHbtUOCL_4Cs7gPsXGkR315WHBhsWOqg-vhgg0_tz5cNd7gC8tAVGip6hYg4JCFlDzms"
        />
      </section>
      {/* END: Bottom Section */}

    </main>
    /* END: Main Page Content */
  )
}
