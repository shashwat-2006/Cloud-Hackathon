export async function GET() {
  return Response.json({
    status: "OK",
    message: "CloudWise backend is healthy",
    roll_no: "2500320101059",
    personal_variant: "59",
    problem: 2,
    commit:
      process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "local"
  });
}