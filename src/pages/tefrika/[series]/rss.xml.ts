import rss from "@astrojs/rss";
import type { APIContext, InferGetStaticPropsType } from "astro";
import { SITE } from "@config";
import { chaptersForSeries, getEditorial } from "@utils/editorial";
import { articlePath } from "@utils/paths";
import { mediaNamespace, rssCover } from "@utils/rss";

export async function getStaticPaths() {
  const publication = await getEditorial();
  return publication.serials.map(series => ({
    params: { series: series.id },
    props: { series, publication },
  }));
}

export async function GET({
  props: { series, publication },
}: APIContext<InferGetStaticPropsType<typeof getStaticPaths>>) {
  const chapters = chaptersForSeries(publication, series.id);
  const seriesPath = chapters.length ? `tefrika/${series.id}/` : "tefrika/";
  const items = await Promise.all(
    chapters.reverse().map(async chapter => {
      const { data } = chapter;
      const issue = publication.issuesById.get(data.issue.id)!;
      const shareImage = "shareImage" in data ? data.shareImage : undefined;
      return {
        link: new URL(articlePath(chapter), SITE.website).href,
        title: data.title,
        description: data.description,
        pubDate: issue.data.date,
        customData: await rssCover(shareImage ?? issue.data.cover),
      };
    })
  );
  return rss({
    title: series.data.title,
    description: series.data.description,
    site: new URL(seriesPath, SITE.website),
    xmlns: mediaNamespace,
    items: items.sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime()),
  });
}
