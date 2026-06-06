import React from "react";
import { Outlet } from "react-router-dom";

// Components
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function MainLayout() {
	return (
		<div
			style={{
				display: "flex",
				minHeight: "100vh",
				width: "100vw",
				overflowX: "hidden",
			}}
		>
			<div
				style={{ width: "240px", backgroundColor: "#2c2fff", color: "white" }}
			>
				<Sidebar />
			</div>

			<div style={{ display: "flex", flexDirection: "column", flexGrow: "1", }}>
				<div
					style={{
						display: "flex",
						height: "80px",
						backgroundColor: "rgb(0, 4, 255)",
						color: "wheat",
						alignItems:'center'
					}}
				>
					<Navbar />
				</div>

				<div style={{ flexGrow: "1", padding: "24px" }}>
					<Outlet />
				</div>

				<div
					style={{
						padding: "12px 24px",
						textAlign: "center",
						fontSize: "12px",
						color: "#aaa",
					}}
				>
					Main Layout - Medical Center Management
				</div>
			</div>
		</div>
	);
}
