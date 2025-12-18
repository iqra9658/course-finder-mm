import { 
  CpuChipIcon, SparklesIcon, BoltIcon, PaintBrushIcon, 
  ServerIcon, LockClosedIcon, RocketLaunchIcon, SwatchIcon 
} from '@heroicons/react/24/outline';

const IconComponent = ({ iconName, size = 48 }) => {
  const icons = {
    CpuChipIcon: <CpuChipIcon width={size} height={size} className="text-gray-500" />,
    SparklesIcon: <SparklesIcon width={size} height={size} className="text-purple-500" />,
    BoltIcon: <BoltIcon width={size} height={size} className="text-yellow-500" />,
    PaintBrushIcon: <PaintBrushIcon width={size} height={size} className="text-pink-500" />,
    ServerIcon: <ServerIcon width={size} height={size} className="text-green-500" />,
    LockClosedIcon: <LockClosedIcon width={size} height={size} className="text-blue-500" />,
    RocketLaunchIcon: <RocketLaunchIcon width={size} height={size} className="text-orange-500" />,
    SwatchIcon: <SwatchIcon width={size} height={size} className="text-indigo-500" />
  };
  return icons[iconName] || <CpuChipIcon width={size} height={size} className="text-gray-500" />;
};

const CourseList = ({ courses }) => {
  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
      gap: '2rem' 
    }}>
      {courses.map(course => (
        <div key={course.id} style={{
          background: 'rgba(255,255,255,0.95)',
          borderRadius: '20px',
          padding: '1rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          transition: 'all 0.3s ease',
          border: '1px solid #f1f5f9'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-10px)';
          e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        }}>
          {/* NEW ICON HEADER */}
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
            <IconComponent iconName={course.icon} size={52} />
            <div style={{ flex: 1, marginLeft: '1.2rem' }}>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#1e293b', margin: 0 }}>
                {course.name}
              </h3>
            </div>
          </div>
          
          {/* CATEGORY TAG */}
          <span style={{
            padding: '0.5rem 1rem',
            background: '#667eea',
            color: 'white',
            borderRadius: '20px',
            fontSize: '0.9rem',
            fontWeight: '600',
            display: 'inline-block',
            marginBottom: '1rem'
          }}>
            {course.category}
          </span>
          
          <p style={{ color: '#64748b', lineHeight: 1.6, margin: 0 }}>
            {course.description}
          </p>
        </div>
      ))}
      {courses.length === 0 && (
        <div style={{ 
          gridColumn: '1 / -1', 
          textAlign: 'center', 
          padding: '4rem 2rem',
          color: '#64748b'
        }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>No courses found</h3>
          <p>Try searching by course name or category!</p>
        </div>
      )}
    </div>
  )
}

export default CourseList
