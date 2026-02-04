const firstNames = [
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
  'William', 'Barbara', 'David', 'Elizabeth', 'Richard', 'Susan', 'Joseph', 'Jessica',
  'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa'
]

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White'
]

const descriptions = [
  'Software engineer with 5 years of experience',
  'Product manager specializing in SaaS',
  'UX designer passionate about accessibility',
  'Data scientist working with ML models',
  'Full-stack developer building web apps',
  'DevOps engineer automating deployments',
  'Mobile developer creating iOS apps',
  'Technical writer documenting APIs',
  'QA engineer ensuring quality',
  'Security analyst protecting systems'
]

export function generateMockData(count) {
  return Array.from({ length: count }, (_, i) => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
    const name = `${firstName} ${lastName}`
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`
    const description = descriptions[Math.floor(Math.random() * descriptions.length)]

    return {
      id: i,
      name,
      email,
      description
    }
  })
}
