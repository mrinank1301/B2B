
import { useState } from "react";
import { Input } from "@/components/ui/input";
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
import { CalendarIcon, ArrowRight, Filter } from "lucide-react";
import { Select } from "@/components/ui/select";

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

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Users Data</h1>
        <p className="text-gray-600">Manage and analyze candidate performance</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <Input 
              type="text" 
              placeholder="Select date" 
              className="pl-10 pr-8" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
          <div className="relative">
            <Input 
              type="text" 
              placeholder="Select a role" 
              className="pr-8"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <div className="relative">
            <Input 
              type="text" 
              placeholder="Select Status" 
              className="pr-8"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-end mb-6">
        <Button className="bg-blue-700 hover:bg-blue-800">
          Apply
        </Button>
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
                    <Button variant="ghost" size="sm" className="p-0">
                      <ArrowRight size={18} />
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
