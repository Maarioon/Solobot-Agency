// Dashboard renders the two image sections exactly as in the original HTML.
// The layout styles (.dashboard-container, .image-block) live in index.css.

export default function DashboardPage() {
  return (
    /* BEGIN: Dashboard Layout */
    <main className="dashboard-container" data-purpose="dashboard-main-view">
      {/* BEGIN: Top Section */}
      {/* Contains the Sidebar, Command Center stats, and top row of Bot Health Snapshots */}
      <section data-purpose="dashboard-top-part">
        <img
          alt="Dashboard Top: Command Center and Bot Health"
          className="image-block"
          src="https://lh3.googleusercontent.com/aida/ADBb0uhaoBieJCOe0aP7laG6CHRAF0KRq0k58EXF4O851LbcjzEQPXtxyMAfu5OIQ4As6d4504ryMhiYgWicFeMlfztkaFmswB-mqVsIxxYpkGckXUVtuNEZtHwHPFTTqu_mobHz3dSu5e7xf6jUkeG74EOKJfjMEcjAbbxxK8L0Av_t5Pzto4Df0bfpBAncV-yJgD1sgGsSN9PCJ4OBGsrWao3EdCsEI3MlLVTTL40Rlf__ah3eyd6su11EZEb8DmvxArlN8jwLT0s5RVc"
        />
      </section>
      {/* END: Top Section */}

      {/* BEGIN: Bottom Section */}
      {/* Contains the remaining Sidebar items and the second row of Bot Health Snapshots */}
      <section data-purpose="dashboard-bottom-part">
        <img
          alt="Dashboard Bottom: System Management and Additional Bots"
          className="image-block"
          src="https://lh3.googleusercontent.com/aida/ADBb0ujXj_G6BhdLK9QMFPJ276VBRPJecdBYWbP55fOqjL52AvynFVESHliqO7gNZhItIznA-06HGsYj1Rn_Vv1U29AJ93SvF_fFvxpiKke5NucUy49Tj74enp04i6YgzRmx1efnzWr_3Uk_Xzl3zk_jUjtijqaddaU7txhpj4zLXCunL1uECm7fsUAUE75pulyuLMUEOJsgeLfbiEtj3W971oxDguWaseUByoG2ERoXBgqc7ZAgevstfCsiXlDVed5RuIqNDS5vhlz6PLo"
        />
      </section>
      {/* END: Bottom Section */}
    </main>
    /* END: Dashboard Layout */
  )
}
