import type { Metadata } from "next";
import { FeatureImage, Hero, PageShell, TextBlock } from "../components";
import { images } from "../site-data";

export const metadata: Metadata = {
  title: "Things to Do Near Cayuga House in Ithaca",
  description:
    "A guide to Cayuga Lake, Stewart Park, Taughannock Falls, Finger Lakes wine country, Downtown Ithaca, Cornell, Ithaca College, and Ithaca's gorges.",
  alternates: { canonical: "/attractions" },
};

export default function Attractions() {
  return (
    <PageShell>
      <Hero
        alt="Cayuga Lake near Ithaca, New York."
        copy="Cayuga House is close to the lake, downtown Ithaca, Cornell, Ithaca College, wineries, parks, waterfalls, and the Finger Lakes region."
        eyebrow="Attractions"
        image={images.lake}
        title="Things to Do Near Cayuga House"
      />
      <TextBlock title="Cayuga Lake">
        <p>
          Cayuga Lake is the longest of central New York's glacial Finger Lakes,
          at 38 miles long and 435 feet deep at its deepest point. There are
          many lakeside access points and fun activities to do on and around
          Cayuga Lake.
        </p>
      </TextBlock>
      <section className="mini-gallery" aria-label="Cayuga Lake and Ithaca scenery">
        <img alt="Cayuga Lake shoreline near Ithaca." src="/assets/49-jwp-cayugahouse-1004233.jpg" />
        <img alt="Waterfront view near Cayuga Lake." src="/assets/50-jwp-cayugahouse-1008649.jpg" />
        <img alt="Sunset over Cayuga Lake." src="/assets/52-jwp-cayugalake-sunset-3.jpg" />
        <img alt="Ithaca Falls surrounded by trees." src="/assets/54-jwp-ithacafalls-1001592.jpg" />
      </section>
      <TextBlock title="Stewart Park">
        <p>
          Within walking distance of Cayuga House, Stewart Park sits on the
          southern end of the lake and is home to pavilions, tennis courts, a
          playground with a carousel, athletic fields, walking trails, a duck
          pond, a spray pool, a municipal golf course, and a bird sanctuary.
        </p>
        <p>
          Up the road from the park, Cornell Community Sailing provides visitors
          with the opportunity to sail on Cayuga Lake. Connected to the park via
          trails, Ithaca Farmer's Market is a cooperative market with over 160
          members who locally grow or produce vegetables, fruits, pastured
          meats, bakeries, and artisanal gifts.
        </p>
      </TextBlock>
      <TextBlock title="Taughannock">
        <p>
          Taughannock Falls carves a 400 ft. deep gorge through layers of
          sandstone with a 215 ft. breathtaking waterfall. The state park
          provides access to Cayuga Lake, a picnic area, concessions, a
          playground, areas for camping, and multiple hiking trails.
        </p>
        <p>
          Northwest of the falls is the historic Village of Trumansburg, home to
          cultural resources including the Ulysses Philomathic Library, the
          Trumansburg Conservatory of Fine Arts, and the Ulysses Historical
          Society Museum.
        </p>
      </TextBlock>
      <TextBlock title="Finger Lakes Wine Country">
        <p>
          Finger Lakes Wine Country is home to three distinct wine trails, each
          offering wine and food pairing events throughout the year. Outside of
          the vineyards, microbreweries and distilleries offer another way to
          sample the region.
        </p>
        <p>
          Lakeside bistros and sunset dinners at waterfront restaurants offer
          memorable dining experiences after a day of wine tasting and shopping.
        </p>
      </TextBlock>
      <TextBlock kicker="Downtown / Collegetown / Gorges" title="Downtown">
        <p>
          Downtown Ithaca is surrounded by waterfalls, lakes and forests, and is
          a dynamic hub for specialty shops, dining, galleries, theaters, and
          historic architecture. The Ithaca Commons is a four-block,
          pedestrian-only section of Downtown with unique stores and
          restaurants.
        </p>
      </TextBlock>
      <TextBlock title="Cornell University & Ithaca College">
        <p>
          Ithaca College's campus on South Hill and Cornell's campus on East Hill
          both have picturesque views overlooking Cayuga Lake. Together they
          help make Ithaca a destination for higher education and cultural life.
        </p>
      </TextBlock>
      <TextBlock title="Ithaca is Gorges">
        <p>
          Ithaca is famous for its many gorges, natural trails, waterfalls and
          creeks. Ithaca Falls, Buttermilk Falls, Robert H. Treman State Park,
          Cascadilla Falls and Cascadilla Gorge Trail provide a scenic oasis for
          nature lovers and adventure seekers.
        </p>
      </TextBlock>
      <FeatureImage alt="Ithaca gorge near Cayuga House." src={images.gorge} />
    </PageShell>
  );
}
