import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRightIcon } from 'lucide-react';
import { Table, Td, Th, Tr } from '../ui/Table';
import { Avatar } from '../ui/Avatar';
import { StatusBadge } from './StatusBadge';
import { employeeName, fullName } from '../../data/employees';
import { formatDate } from '../../utils/format';
import type { Employee } from '../../types/hr';

export function EmployeeTable({ people }: {people: Employee[];}) {
  const navigate = useNavigate();

  return (
    <Table caption="Employee directory">
      <thead>
        <tr>
          <Th>Employee</Th>
          <Th>Role</Th>
          <Th>Department</Th>
          <Th>Manager</Th>
          <Th>Location</Th>
          <Th>Started</Th>
          <Th>Status</Th>
          <Th align="right" />
        </tr>
      </thead>
      <tbody>
        {people.map((person) =>
        <Tr key={person.id} interactive onClick={() => navigate(`/employees/${person.id}`)}>
            <Td>
              <span className="flex items-center gap-3">
                <Avatar name={fullName(person)} size="sm" />
                <span className="min-w-0">
                  <Link
                  to={`/employees/${person.id}`}
                  onClick={(event) => event.stopPropagation()}
                  className="block truncate font-medium text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
                  
                    {fullName(person)}
                  </Link>
                  <span className="block truncate text-2xs text-ink-faint">{person.employeeCode}</span>
                </span>
              </span>
            </Td>
            <Td>
              <span className="block max-w-[13rem] truncate">{person.jobTitle}</span>
              <span className="block text-2xs text-ink-faint">{person.employmentType}</span>
            </Td>
            <Td>{person.department}</Td>
            <Td className="text-ink-muted">{employeeName(person.managerId)}</Td>
            <Td className="text-ink-muted">{person.location}</Td>
            <Td className="whitespace-nowrap text-ink-muted">{formatDate(person.startDate)}</Td>
            <Td>
              <StatusBadge status={person.status} />
            </Td>
            <Td align="right">
              <ChevronRightIcon className="ml-auto h-4 w-4 text-ink-faint" />
            </Td>
          </Tr>
        )}
      </tbody>
    </Table>);

}