import "./App.css";
import { Route, Routes } from "react-router-dom";

// Components
import Dashboard from "./pages/Dashboard";
import Appointments from "./pages/Appointments";
import Login from "./pages/Login";
import Patients from "./pages/Patients";
import Notfound from "./pages/Notfound";
import MainLayout from './components/MainLayout'

function App() {
	return (
		<div className="App">
			<Routes>
				<Route path="/login" element={<Login />} />

				<Route path="/" element={<MainLayout />}>
					<Route index element={<Dashboard />} /> {/** الصفحة الرئيسية للمسار */}
					<Route path="/appointments" element={<Appointments />} />
					<Route path="/patients" element={<Patients />} />
				</Route>


				{/* Not found page */}
				<Route path="*" element={<Notfound />} />
			</Routes>
		</div>
	);
}

export default App;
