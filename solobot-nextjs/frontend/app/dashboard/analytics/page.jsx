import Image from 'next/image'

export const metadata = { title: 'SoloBot Agency - Analytics Hub' }

export default function AnalyticsPage() {
  return (
    <main className="analytics-container" data-purpose="analytics-page-content">

      {/* BEGIN: Header and Key Metrics Section */}
      <section data-purpose="header-metrics" id="section-1">
        <Image alt="Analytics Hub Header and Primary Metrics"
          src="https://lh3.googleusercontent.com/aida/ADBb0ugrAWBOqRO8Cf4hRY8kZfDsDsFrVwLSpsDB0J3ad_HHCSriZOD1FPxyFgBZq-CjwTiGnlXx6t-oPo4gUEk1DsbRgabRvHuYFm3I1anQkb1RGu1etwX4kSeyoXRUaMx_d8p32lLt_LvlJuoFB9L2hIg8pfnM5R6Iq0wKEQ9x54spY19t7acTkoIjchQRnszB0T3tPKXhUcDhWfiRmdOs9R1tOQAoHUv96jeTI7_J3zRTblk6Eck_2KGZPw0z86ugPUm6HQZzZR075nI"
          width={1512} height={800} unoptimized style={{ width:'100%', height:'auto', display:'block' }} />
      </section>
      {/* END: Header and Key Metrics Section */}

      {/* BEGIN: Activity Heatmap Section */}
      <section data-purpose="activity-heatmap" id="section-2">
        <Image alt="30-Day Activity Heatmap"
          src="https://lh3.googleusercontent.com/aida/ADBb0uiYeObt7ZyTriYRqIH-zG8QqsL63zykKSKJLB5Xg-9pnVSblicwD_prAJxcZ67DnQbhOL7dZste8OFeX13sw90MeBVdkrMGim9HgdtnzRo4r9S2HJQjp2sbOnBcxD6pKxND_bJ4rr-dsmtUfBNvA8D5QUc34iZz2nzWdy4_LnyvKQIOGmePzFPMyZEpzvs7UKsbyWNXSwyKX0HTzLyix_DohT8ZqqiPN00KBgajf4rFZCxvgRPUZyXxnhKAdv7awPVSzhPyQZu6baU"
          width={1512} height={800} unoptimized style={{ width:'100%', height:'auto', display:'block' }} />
      </section>
      {/* END: Activity Heatmap Section */}

      {/* BEGIN: Performance and Efficiency Section */}
      <section data-purpose="performance-efficiency" id="section-3">
        <Image alt="Top Performing Bots and Efficiency Metrics"
          src="https://lh3.googleusercontent.com/aida/ADBb0ujT6r_6voO6WyQUkKuGXEOAcert2x6Kvo4GgJQcG0-LZFz-fA4jLGaBP8uOTlLhtkHNiH_e5rQ1YcN6tlTBwteYAM4HtYB_Qt2NE-O6J_HsnIeQ2COYSQ4sGDrB_ZxlS1ePKv2q095tsYRm747wyRIdCCZ6MAoolrzrrdNncIE-eR082dh4yi5bmOr0ki8lL8dep1oKUXA1X8prUMVvKMo6R1vXNo7KNpP0hsBXwIGh3ZMFlUBCtvkCvnHbUbOMoaL7hyAOMSgOyXE"
          width={1512} height={800} unoptimized style={{ width:'100%', height:'auto', display:'block' }} />
      </section>
      {/* END: Performance and Efficiency Section */}

      {/* BEGIN: ROI Projection and Footer Section */}
      <section data-purpose="roi-projection-footer" id="section-4">
        <Image alt="12-Month ROI Projection and Sidebar Footer"
          src="https://lh3.googleusercontent.com/aida/ADBb0uisXmhujQoufRqbqSZ7llkxQOzGeg93QlTTNGmrAXj2ojrxpctJmR8kTXdrWLY-oaP6KXJl6wye7Gd0Lpi1zqKMvCBGiEDINCWBFKBOxmSP5BKvl_paZAdkvilqMAfreU3PDmJMlT1h6r1P0uYCSmGd9vpzETdkP4c4M4KF7mmd8CKQ-Ppcongldp0iD2IPugkl8zVfpNtNGLOFCiL1WVO88fvp_WzuDlFS3XJCGGgVxTMcKe6LRTSue_UvEqHS46Q6r4zf03Dl6A"
          width={1512} height={800} unoptimized style={{ width:'100%', height:'auto', display:'block' }} />
      </section>
      {/* END: ROI Projection and Footer Section */}

    </main>
  )
}
