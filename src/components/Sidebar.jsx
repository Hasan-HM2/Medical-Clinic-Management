import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

// MUI
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PeopleIcon from "@mui/icons-material/People";

export default function Sidebar() {
	const location = useLocation();

	return (
		<div>
			<List component="nav">
				{/* Dashbord */}
				<ListItem>
					<ListItemButton
						sx={{
							"&.Mui-selected": {
								backgroundColor: "rgba(255, 255, 255, 0.2)",
							},
							"&:hover": {
								backgroundColor: "rgba(255, 255, 255, 0.1)",
							},
						}}
						selected={location.pathname === "/"}
						component={Link}
						to={"/"}
					>
						<ListItemIcon>
							<DashboardIcon sx={{ color: "white" }} />
						</ListItemIcon>
						<ListItemText primary="Dashboard" />
					</ListItemButton>
				</ListItem>
				{/* ===Dashbord=== */}

				{/* Pastients */}
				<ListItem>
					<ListItemButton
						sx={{
							"&.Mui-selected": {
								backgroundColor: "rgba(255, 255, 255, 0.2)",
							},
							"&:hover": {
								backgroundColor: "rgba(255, 255, 255, 0.1)",
							},
						}}
						selected={location.pathname === "/patients"}
						component={Link}
						to={"/patients"}
					>
						<ListItemIcon>
							<PeopleIcon sx={{ color: "white" }} />
						</ListItemIcon>
						<ListItemText primary="Patients" />
					</ListItemButton>
				</ListItem>
				{/* ===Pastients=== */}

				{/* Appointments  */}
				<ListItem>
					<ListItemButton
						sx={{
							"&.Mui-selected": {
								backgroundColor: "rgba(255, 255, 255, 0.2)",
							},
							"&:hover": {
								backgroundColor: "rgba(255, 255, 255, 0.1)",
							},
						}}
						selected={location.pathname === "/appointments"}
						component={Link}
						to={"/appointments"}
					>
						<ListItemIcon>
							<CalendarMonthIcon sx={{ color: "white" }} />
						</ListItemIcon>
						<ListItemText primary="Appointments" />
					</ListItemButton>
				</ListItem>
				{/* ===Appointments=== */}
			</List>
		</div>
	);
}
