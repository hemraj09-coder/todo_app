"use client";
import { Button } from "@/components/ui/button";
import { authClient, signOut } from "@/lib/auth-client";
import { navigate } from "next/dist/client/components/segment-cache/navigation";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
	const router = useRouter();
	const { data: session } = authClient.useSession();

	useEffect(() => {
		console.log(session);
	});
	const handleSignOut = async () => {
		const responce = await signOut({
			fetchOptions: {
				onSuccess: () => {
					router.push("/login"); // redirect to login page
				},
			},
		});
	};
	return (
		<div className="flex flex-col gap-6">
			{session ? (
				<div className="flex gap-16">
					<h1>Welcome {session?.user.name} !</h1>
					<Button className="max-w-32" type="submit" onClick={handleSignOut}>
						SignOut
					</Button>
				</div>
			) : (
				<>
					<Link href={"/signup"}>Sign Up</Link>
					<Link href={"/login"}>LogIn</Link>
				</>
			)}
		</div>
	);
}
