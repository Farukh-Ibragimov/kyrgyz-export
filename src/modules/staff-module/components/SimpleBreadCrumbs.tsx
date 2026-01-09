import { IconArrowRight } from '@shared/assets/icons'
import { namesMap } from '@shared/constants/consts'
import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const departmentNames: Record<string, string> = {
  leadership: 'Руководство и административный отдел',
  exportDevelopment: 'Отдел по развитию экспорта',
  financialEconomic: 'Финансово-экономический отдел',
  marketingInternational: 'Отдел маркетинга и международных связей',
}

export const SimpleBreadCrumbs: React.FC<{ color?: string }> = ({
  color = 'rgba(0, 0, 0, 0.8)',
}) => {
  const location = useLocation()
  const queryParams = new URLSearchParams(location.search)
  const department = queryParams.get('department')

  const textStyle = {
    color: color,
    fontFamily: 'Inter, sans-serif',
    fontSize: '18px',
    fontWeight: 500,
    lineHeight: '140%',
    textDecoration: 'none' as const,
  }
  if (location.pathname === '/staff') {
    return (
      <nav style={{ display: 'flex', marginTop: '24px' }}>
        <ul
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            margin: 0,
            padding: 0,
            listStyle: 'none',
          }}
        >
          <li style={{ display: 'flex', gap: '16px', alignItems: 'center', ...textStyle }}>
            <Link
              to='/'
              style={textStyle}
            >
              Главная
            </Link>
          </li>

          <li style={{ display: 'flex', gap: '16px', alignItems: 'center', ...textStyle }}>
            <div style={{ margin: '0 4px' }}>
              <IconArrowRight
                width={14}
                height={14}
                color={color}
              />
            </div>
            <Link
              to='/about'
              style={textStyle}
            >
              О центре
            </Link>
          </li>

          <li style={{ display: 'flex', gap: '16px', alignItems: 'center', ...textStyle }}>
            <div style={{ margin: '0 4px' }}>
              <IconArrowRight
                width={14}
                height={14}
                color={color}
              />
            </div>
            <span style={textStyle}>Структура центра</span>
          </li>
        </ul>
      </nav>
    )
  }

  if (location.pathname === '/staffDetails' && department && departmentNames[department]) {
    return (
      <nav style={{ display: 'flex', marginTop: '24px' }}>
        <ul
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            margin: 0,
            padding: 0,
            listStyle: 'none',
          }}
        >
          <li style={{ display: 'flex', gap: '16px', alignItems: 'center', ...textStyle }}>
            <Link
              to='/'
              style={textStyle}
            >
              Главная
            </Link>
          </li>

          <li style={{ display: 'flex', gap: '16px', alignItems: 'center', ...textStyle }}>
            <div style={{ margin: '0 4px' }}>
              <IconArrowRight
                width={14}
                height={14}
                color={color}
              />
            </div>
            <Link
              to='/about'
              style={textStyle}
            >
              О центре
            </Link>
          </li>

          <li style={{ display: 'flex', gap: '16px', alignItems: 'center', ...textStyle }}>
            <div style={{ margin: '0 4px' }}>
              <IconArrowRight
                width={14}
                height={14}
                color={color}
              />
            </div>
            <Link
              to='/staff'
              style={textStyle}
            >
              Структура центра
            </Link>
          </li>

          <li style={{ display: 'flex', gap: '16px', alignItems: 'center', ...textStyle }}>
            <div style={{ margin: '0 4px' }}>
              <IconArrowRight
                width={14}
                height={14}
                color={color}
              />
            </div>
            <span style={textStyle}>{departmentNames[department]}</span>
          </li>
        </ul>
      </nav>
    )
  }

  if (location.pathname === '/staffDetails') {
    return (
      <nav style={{ display: 'flex', marginTop: '24px' }}>
        <ul
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            margin: 0,
            padding: 0,
            listStyle: 'none',
          }}
        >
          <li style={{ display: 'flex', gap: '16px', alignItems: 'center', ...textStyle }}>
            <Link
              to='/'
              style={textStyle}
            >
              Главная
            </Link>
          </li>

          <li style={{ display: 'flex', gap: '16px', alignItems: 'center', ...textStyle }}>
            <div style={{ margin: '0 4px' }}>
              <IconArrowRight
                width={14}
                height={14}
                color={color}
              />
            </div>
            <Link
              to='/about'
              style={textStyle}
            >
              О центре
            </Link>
          </li>

          <li style={{ display: 'flex', gap: '16px', alignItems: 'center', ...textStyle }}>
            <div style={{ margin: '0 4px' }}>
              <IconArrowRight
                width={14}
                height={14}
                color={color}
              />
            </div>
            <Link
              to='/staff'
              style={textStyle}
            >
              Структура центра
            </Link>
          </li>

          <li style={{ display: 'flex', gap: '16px', alignItems: 'center', ...textStyle }}>
            <div style={{ margin: '0 4px' }}>
              <IconArrowRight
                width={14}
                height={14}
                color={color}
              />
            </div>
            <span style={textStyle}>Руководство и административный отдел</span>
          </li>
        </ul>
      </nav>
    )
  }

  const pathParts = location.pathname.split('/').filter(Boolean)

  const crumbs = pathParts.map((part, index) => {
    const path = '/' + pathParts.slice(0, index + 1).join('/')
    return {
      name: namesMap[part] ?? part,
      path,
    }
  })

  return (
    <nav style={{ display: 'flex', marginTop: '24px' }}>
      <ul
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          margin: 0,
          padding: 0,
          listStyle: 'none',
        }}
      >
        <li style={{ display: 'flex', gap: '16px', alignItems: 'center', ...textStyle }}>
          <Link
            to='/'
            style={textStyle}
          >
            {namesMap['']}
          </Link>
        </li>

        {crumbs.map((crumb, index) => (
          <li
            key={crumb.path}
            style={{ display: 'flex', gap: '16px', alignItems: 'center', ...textStyle }}
          >
            <div style={{ margin: '0 4px' }}>
              <IconArrowRight
                width={14}
                height={14}
                color={color}
              />
            </div>

            {index === crumbs.length - 1 ? (
              <span style={textStyle}>{crumb.name}</span>
            ) : (
              <Link
                to={crumb.path}
                style={textStyle}
              >
                {crumb.name}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
