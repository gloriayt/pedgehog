import type { ReactNode } from "react";
import idleImg from "../assets/pretzel-idle.webp";
import { authClient } from "../lib/authClient";
import DsShell from "./DsShell";
import Loader from "./Loader";

export function AuthGate({ children }: { children: ReactNode }) {
	const { data: session, isPending, error } = authClient.useSession();

	if (error || isPending) {
		return (
			<DsShell
				sprite={idleImg}
				bottom={
					<div className="speech">
						{isPending ? (
							<>
								<Loader /> Checking session
							</>
						) : (
							"Error, pls reload."
						)}
					</div>
				}
			/>
		);
	}

	if (!session) {
		return (
			<DsShell
				sprite={idleImg}
				bottom={
					<div className="btn-row">
						<button
							type="button"
							className="btn btn-go"
							onClick={() =>
								authClient.signIn.social({
									provider: "google",
									callbackURL: "/",
								})
							}
						>
							SIGN IN
						</button>
					</div>
				}
			/>
		);
	}

	return <>{children}</>;
}
