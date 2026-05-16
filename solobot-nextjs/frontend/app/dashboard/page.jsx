import Image from 'next/image'

export const metadata = { title: 'SoloBot Agency Dashboard' }

export default function DashboardPage() {
  return (
    <main className="dashboard-container" data-purpose="dashboard-main-view">

      {/* BEGIN: Top Section */}
      <section data-purpose="dashboard-top-part">
        <Image
          alt="Dashboard Top: Command Center and Bot Health"
          className="image-block"
          src="https://lh3.googleusercontent.com/aida/ADBb0uhaoBieJCOe0aP7laG6CHRAF0KRq0k58EXF4O851LbcjzEQPXtxyMAfu5OIQ4As6d4504ryMhiYgWicFeMlfztkaFmswB-mqVsIxxYpkGckXUVtuNEZtHwHPFTTqu_mobHz3dSu5e7xf6jUkeG74EOKJfjMEcjAbbxxK8L0Av_t5Pzto4Df0bfpBAncV-yJgD1sgGsSN9PCJ4OBGsrWao3EdCsEI3MlLVTTL40Rlf__ah3eyd6su11EZEb8DmvxArlN8jwLT0s5RVc"
          width={1511} height={800} unoptimized
        />
      </section>
      {/* END: Top Section */}

      {/* BEGIN: Bottom Section */}
      <section data-purpose="dashboard-bottom-part">
        <Image
          alt="Dashboard Bottom: System Management and Additional Bots"
          className="image-block"
          src="https://lh3.googleusercontent.com/aida/ADBb0ujXj_G6BhdLK9QMFPJ276VBRPJecdBYWbP55fOqjL52AvynFVESHliqO7gNZhItIznA-06HGsYj1Rn_Vv1U29AJ93SvF_fFvxpiKke5NucUy49Tj74enp04i6YgzRmx1efnzWr_3Uk_Xzl3zk_jUjtijqaddaU7txhpj4zLXCunL1uECm7fsUAUE75pulyuLMUEOJsgeLfbiEtj3W971oxDguWaseUByoG2ERoXBgqc7ZAgevstfCsiXlDVed5RuIqNDS5vhlz6PLo"
          width={1511} height={800} unoptimized
        />
      </section>
      {/* END: Bottom Section */}

    </main>
  )
}
