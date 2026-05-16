import Image from 'next/image'

export const metadata = { title: 'Solobot Agency - My Bots' }

export default function MyBotsPage() {
  return (
    <main className="page-container" data-purpose="dashboard-main">

      {/* BEGIN: Top Section */}
      <section style={{ width:'100%', display:'block' }} data-purpose="header-and-top-bots">
        <Image
          alt="Solobot Agency Dashboard Top Section"
          src="https://lh3.googleusercontent.com/aida/ADBb0uiwjEhJFYvpJpfBCDoBloqB-iPpao96eI1uXEm3RgjpTEXiPXwIB7YdJW1-rR7L8B4rVtM_AxW--oL-WoUypByKXPY5zteawyBUje5288ny3K1-pOUM7LRc6TQzaWw7WpGcsvvpbZ4zvzo82uIRqYwGegebvZh_Qdp2ktHERO7ud8ub-B-NvFy8ZAqfuJD8_Q3kzu1Jg9-PAnHC016dDjvVLpP9yoyhmMJ-odAG_WCyt3CPmVJUoSehCisM0Pm7CspHJGMFxAPA0S0"
          width={1511} height={800} unoptimized style={{ width:'100%', height:'auto', display:'block' }}
        />
      </section>
      {/* END: Top Section */}

      {/* BEGIN: Middle Section */}
      <section style={{ width:'100%', display:'block' }} data-purpose="middle-bots-and-sidebar">
        <Image
          alt="Solobot Agency Dashboard Middle Section"
          src="https://lh3.googleusercontent.com/aida/ADBb0ujTTo6LqEnqhVcVgobLCJOwkFRwOpx-dUNsekQGWGB2MF_nA542FIvjgJk2bT39TAFBj3LYFCdrxkJrvj2BKDP42ToEp68Jze3OHDtYR742eWAcUmtAq0hj7UuQJ1I9kMJofQXPVNKYw7ixYw0ZaPFAbNdpC0GM_ZZotkJ3H1Nfda-L1uhcf-Zp4Fjx2zsftT32o-pYh5YwLUNGI1Bi48cfIc7su7T7hivsdV1RePneGwxcODwpSCAPSEE6mYdg85JVhLAyV0jH1ts"
          width={1511} height={800} unoptimized style={{ width:'100%', height:'auto', display:'block' }}
        />
      </section>
      {/* END: Middle Section */}

      {/* BEGIN: Bottom Section */}
      <section style={{ width:'100%', display:'block' }} data-purpose="footer-bots-and-signout">
        <Image
          alt="Solobot Agency Dashboard Bottom Section"
          src="https://lh3.googleusercontent.com/aida/ADBb0ugfzMGDj3yWijVs_VMF36IXu_z8FjnVoYGEKtRC-zfM3ZQ81lqiHooUpg7iKEuEawXqf3_NxBTcL2jOtZg5zTAac4gGofWoz8CvMtM0TE4hK7Nu05GlgCnihyoFt7A61H2ernnTW7apnunHGmtYeEs4IkzM3YiqHapjQAhSTsuhIujxGM2blSnh9rsuI9udKcaZNH2GxB_MHbtUOCL_4Cs7gPsXGkR315WHBhsWOqg-vhgg0_tz5cNd7gC8tAVGip6hYg4JCFlDzms"
          width={1511} height={800} unoptimized style={{ width:'100%', height:'auto', display:'block' }}
        />
      </section>
      {/* END: Bottom Section */}

    </main>
  )
}
