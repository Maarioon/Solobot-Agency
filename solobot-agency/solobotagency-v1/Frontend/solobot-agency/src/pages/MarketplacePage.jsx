import React from 'react'

export default function MarketplacePage() {
  return (
    <div className="pb-20">

      {/* BEGIN: Marketplace Page Wrapper */}
      <main className="marketplace-container" data-purpose="marketplace-main-content">

        {/* BEGIN: Header Section */}
        {/* Image 7: Contains Logo, Sidebar Top, Header Title, and Stats Cards */}
        <section data-purpose="page-top" id="header-section">
          <img
            alt="Marketplace Header and Stats"
            src="https://lh3.googleusercontent.com/aida/ADBb0ug6Xi0NrFK8Rr-51453ztRz2_cfYCkdGl5okVOOTf6YzW7qCDMU-ZtZEqYRyIYOLXrQ6pqt2CxagCgEGLeHBaacnjDp6iUpYHJJEHaFINOEQ3499kT7SDI0pmIpGNFxI1JfL5AxMI3sItjBaO1gseYzY0a6lWS2s7A6UQzyQbDdWtxjbd86u2Jiygs6nwslCa3LQRvPY_s7tqi0os-Rta3PVL0IUZ6Z3r3nicLp4uknJLs04jmXI0OOssHzp2-2hFg1p-FOrikXhiQ"
          />
        </section>
        {/* END: Header Section */}

        {/* BEGIN: Featured Blueprints Section */}
        {/* Image 8: Contains Sidebar Navigation and First Row of Blueprint Cards */}
        <section data-purpose="page-middle" id="featured-blueprints">
          <img
            alt="Marketplace Blueprints Row 1"
            src="https://lh3.googleusercontent.com/aida/ADBb0uhiU0j6N6EKfyHWSSxvxdaK5J7XZZHVsMZf5ftvh7CNHsJfbPvN4tuFMGEQiziN_6sea38NGKYCxpicEnQiD_V6pJLljvT77VVcAy_2-zrkxk70wUOB-toENNc_TafPUaXO9vpUnA63XmyugVFXLl7HExmN7tqLbMBcDigPawLDsmd9F3CRw-G7FWA35SviV_gJQCT0TW1g8csxfq0KCRwfRXqzT1R7-qY16-ChUQRL7WRT1WtWjWomoyBedlRzisffM4FbvaXEa_U"
          />
        </section>
        {/* END: Featured Blueprints Section */}

        {/* BEGIN: Additional Blueprints Section */}
        {/* Image 6: Contains Sidebar Bottom and Second Row of Blueprint Cards */}
        <section data-purpose="page-bottom" id="additional-blueprints">
          <img
            alt="Marketplace Blueprints Row 2"
            src="https://lh3.googleusercontent.com/aida/ADBb0ugdyKyqmAxSYbKR0m154a15Uuc8fWwskNKzrofZ_xHWBNojTUgI4Z3Y4D_Q0N-mqbR3g6El3CGeSlsGVhBOiTK0fgJ_fN2bmBTx0l26KJ7mvOcj6UVgUPf05lo-8DiFMp-oPAoY_QjZl71I3zVW0bxkWV8dg9D9oegfUUymQNcRVX2CJxWcYS2a2qikUNTxWe8eLJ-tMj063EL-60kqMcE0G_IUPGrSbYtZzcCjTMWplJJyQiptZl1VZhs3vPmiJd7eC9x0-N-Ccw"
          />
        </section>
        {/* END: Additional Blueprints Section */}

      </main>
      {/* END: Marketplace Page Wrapper */}

      <div className="fixed bottom-0 left-0 w-[210px] p-4 bg-[#020617] border-t border-slate-800" id="sidebar-footer">
        <a className="flex items-center gap-3 hover:opacity-80 transition-opacity" href="#">
          <img
            alt="Sign Out"
            className="w-full h-auto"
            src="https://lh3.googleusercontent.com/aida/ADBb0uiTc7lecHhsUFPb6uAAn62N8Fsbosjhkbn47m6ljg2SBvYjRiuIXgcdt3huekV9vPze-WRhekuhPnM1cpI1rYoZu1Wh7YAn9KzXTEcxNkO0GHVorQKbkwcwis3_KqqonXhdflud7v-Av5EaM3IZCKjjGs-QuxDnYdtdNGjpR34wcPAUiGf2284__JsHp3cLuhFd9_RyyhkzzFMafJUAN19K5rI9UoRmcxV1MkuBXILrLN8oe2vT9b8UkPF-9Tsj4W0MAPGyW8Eq3Q"
          />
        </a>
      </div>

    </div>
  )
}
