import ReleasePage, { releaseMetadata, releaseParams } from "@/views/ReleasePage";

export const dynamicParams = false;
export const generateStaticParams = releaseParams;

type Props = PageProps<"/en/discografia/[id]">;

export async function generateMetadata({ params }: Props) {
  return releaseMetadata((await params).id, "en");
}

export default async function Page({ params }: Props) {
  return <ReleasePage id={(await params).id} lang="en" />;
}
