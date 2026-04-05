import React from 'react';
import { motion } from 'motion/react';

const team = [
  { name: 'Tom Visaggio', role: 'Principal' },
  { name: 'Tyler Olivieri', role: 'Head of Leasing' },
  { name: 'Chandler Olivieri', role: 'Head of Finance' },
  { name: 'Kristie D\'Alto', role: 'Head of Maintenance' },
  { name: 'Meg Orth', role: 'Operations and Compliance Coordinator' },
  { name: 'Ryan Lamon', role: 'Head of Marketing' },
  { name: 'Enriqueta Vasquez', role: 'Team Member' },
  { name: 'Rodrigo Leon', role: 'Team Member' },
  { name: 'Jennimar Amparo', role: 'Team Member' },
];

export default function Team() {
  return (
    <div className="pt-32 pb-24 bg-navy-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-navy-900 mb-6">Our Team is Family</h1>
          <p className="text-xl text-navy-600 max-w-2xl mx-auto">
            Meet the dedicated professionals who make ViZa Property Management the leading choice in Hoboken and Jersey City.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-navy-100 text-center"
            >
              <div className="w-24 h-24 bg-navy-100 rounded-full mx-auto mb-6 flex items-center justify-center text-navy-400 font-bold text-2xl">
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">{member.name}</h3>
              <p className="text-gold-600 font-semibold uppercase tracking-wider text-sm">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
