import Image from 'next/image'

export const metadata = { title: 'Blueprint Marketplace - Solobot Agency' }

export default function MarketplacePage() {
  return (
    <div className="pb-20">
      <main className="marketplace-container" data-purpose="marketplace-main-content">

        {/* BEGIN: Header Section */}
        <section data-purpose="page-top" id="header-section">
          <Image alt="Marketplace Header and Stats"
            src="https://lh3.googleusercontent.com/aida/ADBb0ug6Xi0NrFK8Rr-51453ztRz2_cfYCkdGl5okVOOTf6YzW7qCDMU-ZtZEqYRyIYOLXrQ6pqt2CxagCgEGLeHBaacnjDp6iUpYHJJEHaFINOEQ3499kT7SDI0pmIpGNFxI1JfL5AxMI3sItjBaO1gseYzY0a6lWS2s7A6UQzyQbDdWtxjbd86u2Jiygs6nwslCa3LQRvPY_s7tqi0os-Rta3PVL0IUZ6Z3r3nicLp4uknJLs04jmXI0OOssHzp2-2hFg1p-FOrikXhiQ"
            width={1524} height={800} unoptimized style={{ width:'100%', height:'auto', display:'block' }} />
        </section>
        {/* END: Header Section */}

        {/* BEGIN: Featured Blueprints Section */}
        <section data-purpose="page-middle" id="featured-blueprints">
          <Image alt="Marketplace Blueprints Row 1"
            src="https://lh3.googleusercontent.com/aida/ADBb0uhiU0j6N6EKfyHWSSxvxdaK5J7XZZHVsMZf5ftvh7CNHsJfbPvN4tuFMGEQiziN_6sea38NGKYCxpicEnQiD_V6pJLljvT77VVcAy_2-zrkxk70wUOB-toENNc_TafPUaXO9vpUnA63XmyugVFXLl7HExmN7tqLbMBcDigPawLDsmd9F3CRw-G7FWA35SviV_gJQCT0TW1g8csxfq0KCRwfRXqzT1R7-qY16-ChUQRL7WRT1WtWjWomoyBedlRzisffM4FbvaXEa_U"
            width={1524} height={800} unoptimized style={{ width:'100%', height:'auto', display:'block' }} />
        </section>
        {/* END: Featured Blueprints Section */}

        {/* BEGIN: Additional Blueprints Section */}
        <section data-purpose="page-bottom" id="additional-blueprints">
          <Image alt="Marketplace Blueprints Row 2"
            src="https://lh3.googleusercontent.com/aida/ADBb0ugdyKyqmAxSYbKR0m154a15Uuc8fWwskNKzrofZ_xHWBNojTUgI4Z3Y4D_Q0N-mqbR3g6El3CGeSlsGVhBOiTK0fgJ_fN2bmBTx0l26KJ7mvOcj6UVgUPf05lo-8DiFMp-oPAoY_QjZl71I3zVW0bxkWV8dg9D9oegfUUymQNcRVX2CJxWcYS2a2qikUNTxWe8eLJ-tMj063EL-60kqMcE0G_IUPGrSbYtZzcCjTMWplJJyQiptZl1VZhs3vPmiJd7eC9x0-N-Ccw"
            width={1524} height={800} unoptimized style={{ width:'100%', height:'auto', display:'block' }} />
        </section>
        {/* END: Additional Blueprints Section */}

      </main>
    </div>
  )
}
