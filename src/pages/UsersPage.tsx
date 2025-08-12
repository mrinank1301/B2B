
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { ArrowUpRight } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CalendarIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

const mockData = [
  {
    id: 1,
    name: "Ankit Rao",
    position: "Java Dev",
    status: "Passed",
    date: "2023-05-02",
    score: "85/100"
  },
  {
    id: 2,
    name: "Priya Sharma",
    position: "Front-end Dev",
    status: "Passed",
    date: "2023-05-01",
    score: "78/100"
  },
  {
    id: 3,
    name: "Miguel Rodriguez",
    position: "Full-stack Dev",
    status: "Pending",
    date: "2023-04-30",
    score: "64/100"
  },
  {
    id: 4,
    name: "Sarah Johnson",
    position: "UX/UI Designer",
    status: "Passed",
    date: "2023-04-29",
    score: "92/100"
  },
  {
    id: 5,
    name: "Dev Patel",
    position: "Java Dev",
    status: "Failed",
    date: "2023-04-28",
    score: "55/100"
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Passed":
      return "bg-green-100 text-green-800";
    case "Pending":
      return "bg-yellow-100 text-yellow-800";
    case "Failed":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const UsersPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState<string | undefined>(undefined);
  const [selectedRole, setSelectedRole] = useState<string | undefined>(undefined);
  const [selectedStatus, setSelectedStatus] = useState<string | undefined>(undefined);

  const filteredData = mockData.filter((user) =>
    Object.values(user).some(
      (value) =>
        typeof value === "string" &&
        value.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('default', { month: 'short' });
    return `${day < 10 ? '0' + day : day} ${month}`;
  };

  const Navigate=useNavigate()

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Users Data</h1>
        <p className="text-gray-600">Manage and analyze candidate performance</p>
      </div>
      
      <div className="flex flex-wrap justify-between items-end gap-4 mb-6">
        <div className="flex flex-wrap gap-4">
          <div className="w-[287px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <div className="relative h-[50px]">
              <Select value={selectedDate} onValueChange={setSelectedDate}>
                <SelectTrigger 
                  className="w-full h-full border rounded-md px-4 bg-white flex items-center text-left" 
                  style={{ borderColor: "#e5e7eb" }}
                >
                  <div className="flex items-center">
                    <CalendarIcon className="h-4 w-4 mr-2 text-gray-500" />
                    <SelectValue placeholder="Select date"/>
                  </div>
                </SelectTrigger>
                <SelectContent >
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="yesterday">Yesterday</SelectItem>
                  <SelectItem value="thisWeek">This Week</SelectItem>
                  <SelectItem value="lastWeek">Last Week</SelectItem>
                  <SelectItem value="thisMonth">This Month</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="w-[287px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <div className="relative h-[50px]">
              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger 
                  className="w-full h-full border rounded-md px-4 bg-white flex items-center text-left" 
                  style={{ borderColor: "#e5e7eb" }}
                >
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="java">Java Dev</SelectItem>
                  <SelectItem value="frontend">Front-end Dev</SelectItem>
                  <SelectItem value="fullstack">Full-stack Dev</SelectItem>
                  <SelectItem value="designer">UX/UI Designer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="w-[287px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <div className="relative h-[50px]">
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger 
                  className="w-full h-full border rounded-md px-4 bg-white flex items-center text-left" 
                  style={{ borderColor: "#e5e7eb" }}
                >
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="passed">Passed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        
        <div>
          <Button 
            className="w-[290px] h-[50px] text-base font-medium"
            style={{ backgroundColor: "#1B2ACB" }}
          >
            Apply
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden mb-8">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">User Analysis Table</h2>
        </div>
        
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-6">Candidate Name</TableHead>
              <TableHead>Role Applied</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Score</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>View</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.length > 0 ? (
              filteredData.map((user) => (
                <TableRow key={user.id} className="hover:bg-gray-50">
                  <TableCell className="pl-6 font-medium">{user.name}</TableCell>
                  <TableCell>{user.position}</TableCell>
                  <TableCell>{formatDate(user.date)}</TableCell>
                  <TableCell>{user.score}</TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className={`${getStatusColor(user.status)}`}
                    >
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" className="p-0" onClick={()=>Navigate("/interview/analysis")}>
                      <ArrowUpRight className="scale-125" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                  No results found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default UsersPage;
