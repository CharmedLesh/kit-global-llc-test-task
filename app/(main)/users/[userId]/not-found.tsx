import Link from "next/link";

export default function UserNotFound() {
  return (
    <div className="max-w-3xl mx-auto text-center py-16">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">User not found</h1>
      <p className="text-gray-600 mb-6">
        The user you are looking for does not exist.
      </p>
      <Link href="/" className="text-blue-600 hover:underline">
        Go back home
      </Link>
    </div>
  );
}
