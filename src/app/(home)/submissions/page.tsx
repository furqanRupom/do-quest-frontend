import { Metadata } from "next";

import { getMyBountySubmissions } from "@/services/submission.service"
import { HydrationBoundary, QueryClient, dehydrate } from "@tanstack/react-query"
import MyBountySubmissionstable from "@/components/modules/Home/Submissions/MyBountySubmissionsTable";
import PageHeader from "@/components/shared/PageHeader";


export const metadata: Metadata = {
  title: "Submissions - Do.Quest",
  description: "View and manage your submissions for various quests on Do.Quest. Track your progress, receive feedback, and engage with the community to enhance your learning experience.",
};



interface bountySubmissionProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

const myBountySubmissionsPage = async ({ searchParams }: bountySubmissionProps) => {

  const queryParamsObjects = await searchParams

  const queryString = Object.keys(queryParamsObjects)
    .map((key) => {
      const value = queryParamsObjects[key]

      if (value === undefined) return ""

      if (Array.isArray(value)) {
        return value
          .map((item) => `${encodeURIComponent(key)}=${encodeURIComponent(item)}`)
          .join("&")
      }

      return `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
    })
    .filter(Boolean)
    .join("&")

  const queryClient = new QueryClient()

  await queryClient.prefetchQuery({
    queryKey: ['my-submission'],
    queryFn: () => getMyBountySubmissions(queryString),
    staleTime: 1000 * 60 * 60,     // 1 hour
    gcTime: 1000 * 60 * 60 * 6,    // 6 hours
  })
  /*
  1. TODO : here we take care of own bounties, view, edit, and resubmit request etc. 
 
  */
  return <HydrationBoundary state={dehydrate(queryClient)}>
    <section className="mx-auto min-h-screen w-full max-w-7xl px-5 py-14 sm:px-6 md:py-20">

      <PageHeader
        eyebrow="Workspace"
        title="My Bounty Submissions"
        description="Manage and track all the bounties you’ve submitted, including their status, feedback, and deadlines."
      />
      <MyBountySubmissionstable queryString={queryString} />

    </section>
  </HydrationBoundary>
}

export default myBountySubmissionsPage;
